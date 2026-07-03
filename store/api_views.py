from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.db.models import Q
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import ensure_csrf_cookie
from django.contrib.auth.decorators import login_required
from .models import Product, Category, Cart, CartItem, Order, OrderItem
from .views import get_cart
import json

def product_to_dict(product):
    images = [img.get_image_url() for img in product.images.all() if img.get_image_url()]
    main_image = product.images.filter(is_main=True).first()
    if main_image:
        main_image_url = main_image.get_image_url()
    else:
        main_image_url = images[0] if images else None
    
    return {
        'id': product.id,
        'name': product.name,
        'slug': product.slug,
        'category': {
            'id': product.category.id,
            'name': product.category.name,
            'slug': product.category.slug
        },
        'brand': {
            'id': product.brand.id,
            'name': product.brand.name,
            'slug': product.brand.slug
        },
        'description': product.description,
        'price': str(product.price),
        'old_price': str(product.old_price) if product.old_price else None,
        'stock': product.stock,
        'images': images,
        'main_image': main_image_url,
        'is_featured': product.is_featured
    }

def api_product_list(request):
    products = Product.objects.filter(is_active=True).prefetch_related('images', 'category', 'brand')
    
    category_slug = request.GET.get('category')
    if category_slug:
        products = products.filter(category__slug=category_slug)
        
    query = request.GET.get('q')
    if query:
        products = products.filter(
            Q(name__icontains=query) |
            Q(description__icontains=query) |
            Q(brand__name__icontains=query)
        )
        
    data = [product_to_dict(p) for p in products]
    return JsonResponse({'products': data})

def api_product_detail(request, slug):
    product = get_object_or_404(Product, slug=slug, is_active=True)
    return JsonResponse({'product': product_to_dict(product)})

def api_categories(request):
    categories = Category.objects.all()
    data = [{
        'id': c.id,
        'name': c.name,
        'slug': c.slug,
        'image': c.image.url if c.image else None
    } for c in categories]
    return JsonResponse({'categories': data})

def api_cart_detail(request):
    cart_obj = get_cart(request)
    items = cart_obj.items.all().select_related('product', 'product__brand', 'product__category')
    
    items_data = []
    total_price = 0
    total_qty = 0
    
    for item in items:
        images = [img.get_image_url() for img in item.product.images.all() if img.get_image_url()]
        main_image = item.product.images.filter(is_main=True).first()
        main_image_url = main_image.get_image_url() if main_image else (images[0] if images else None)
        
        item_total = item.product.price * item.quantity
        total_price += item_total
        total_qty += item.quantity
        
        items_data.append({
            'id': item.id,
            'product': {
                'id': item.product.id,
                'name': item.product.name,
                'slug': item.product.slug,
                'price': str(item.product.price),
                'brand': item.product.brand.name,
                'main_image': main_image_url,
                'stock': item.product.stock
            },
            'quantity': item.quantity,
            'total_price': str(item_total)
        })
        
    return JsonResponse({
        'cart_items': items_data,
        'total_price': str(total_price),
        'cart_item_count': total_qty
    })

@require_POST
def api_add_to_cart(request, product_id):
    product = get_object_or_404(Product, id=product_id, is_active=True)
    
    try:
        body = json.loads(request.body)
        quantity = int(body.get('quantity', 1))
    except (json.JSONDecodeError, ValueError):
        quantity = 1
        
    if quantity <= 0:
        return JsonResponse({'error': 'Invalid quantity'}, status=400)
        
    if product.stock < quantity:
        return JsonResponse({'error': f'Not enough stock for {product.name}'}, status=400)
        
    cart_obj = get_cart(request)
    cart_item, created = CartItem.objects.get_or_create(
        cart=cart_obj,
        product=product,
        defaults={'quantity': quantity}
    )
    if not created:
        if cart_item.quantity + quantity > product.stock:
            cart_item.quantity = product.stock
        else:
            cart_item.quantity += quantity
        cart_item.save()
        
    return api_cart_detail(request)

@require_POST
def api_update_cart(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    
    try:
        body = json.loads(request.body)
        quantity = int(body.get('quantity', 1))
    except (json.JSONDecodeError, ValueError):
        return JsonResponse({'error': 'Invalid quantity'}, status=400)
        
    cart_obj = get_cart(request)
    cart_item = get_object_or_404(CartItem, cart=cart_obj, product=product)
    
    if quantity <= 0:
        cart_item.delete()
    elif quantity > product.stock:
        cart_item.quantity = product.stock
        cart_item.save()
    else:
        cart_item.quantity = quantity
        cart_item.save()
        
    return api_cart_detail(request)

@require_POST
def api_remove_from_cart(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    cart_obj = get_cart(request)
    cart_item = get_object_or_404(CartItem, cart=cart_obj, product=product)
    cart_item.delete()
    
    return api_cart_detail(request)

@login_required
@require_POST
def api_checkout(request):
    cart_obj = get_cart(request)
    cart_items = cart_obj.items.all()
    
    if not cart_items.exists():
        return JsonResponse({'error': 'Your bag is empty'}, status=400)
        
    try:
        body = json.loads(request.body)
        address = body.get('address')
        city = body.get('city')
        postal_code = body.get('postal_code')
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid request data'}, status=400)
        
    if not all([address, city, postal_code]):
        return JsonResponse({'error': 'Please fill in all delivery details'}, status=400)
        
    total_price = sum(item.total_price for item in cart_items)
    
    order = Order.objects.create(
        user=request.user,
        first_name=request.user.first_name or request.user.username,
        last_name=request.user.last_name or "",
        email=request.user.email,
        address=address,
        city=city,
        postal_code=postal_code,
        total_price=total_price,
        status='Pending'
    )
    
    for item in cart_items:
        OrderItem.objects.create(
            order=order,
            product=item.product,
            price=item.product.price,
            quantity=item.quantity
        )
        item.product.stock -= item.quantity
        item.product.save()
        
    cart_items.delete()
    
    return JsonResponse({
        'status': 'success',
        'order_id': order.id,
        'message': 'Order placed successfully'
    })
