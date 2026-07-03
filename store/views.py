from django.shortcuts import render, get_object_or_404, redirect
from django.db.models import Q
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
from django.http import JsonResponse
from .models import Product, Category, Cart, CartItem, Order, OrderItem

def get_cart(request):
    if request.user.is_authenticated:
        cart_obj, created = Cart.objects.get_or_create(user=request.user)
    else:
        if not request.session.session_key:
            request.session.create()
        session_key = request.session.session_key
        cart_obj, created = Cart.objects.get_or_create(session_id=session_key)
    return cart_obj

def home(request):
    featured_products = Product.objects.filter(is_active=True, is_featured=True)[:12]
    collections = Category.objects.all()[:6]
    return render(request, 'store/home.html', {'featured_products': featured_products, 'collections': collections})

def product_list(request):
    products = Product.objects.filter(is_active=True)
    categories = Category.objects.all()
    
    category_slug = request.GET.get('category')
    current_category = None
    if category_slug:
        current_category = get_object_or_404(Category, slug=category_slug)
        products = products.filter(category=current_category)
        
    query = request.GET.get('q')
    if query:
        products = products.filter(
            Q(name__icontains=query) |
            Q(description__icontains=query) |
            Q(brand__name__icontains=query)
        )
        
    return render(request, 'store/product_list.html', {
        'products': products,
        'categories': categories,
        'current_category': current_category,
        'query': query
    })

def collections(request):
    collections = Category.objects.all()
    return render(request, 'store/collections.html', {'collections': collections})

def product_detail(request, slug):
    product = get_object_or_404(Product, slug=slug, is_active=True)
    return render(request, 'store/product_detail.html', {'product': product})

def cart(request):
    return render(request, 'store/cart.html')

@require_POST
def add_to_cart(request, product_id):
    product = get_object_or_404(Product, id=product_id, is_active=True)
    quantity = int(request.POST.get('quantity', 1))
    
    if quantity <= 0:
        return redirect('store:cart')
        
    if product.stock < quantity:
        messages.error(request, f"Not enough stock available for {product.name}.")
        return redirect('store:product_detail', slug=product.slug)
        
    cart_obj = get_cart(request)
    cart_item, created = CartItem.objects.get_or_create(
        cart=cart_obj,
        product=product,
        defaults={'quantity': quantity}
    )
    if not created:
        if cart_item.quantity + quantity > product.stock:
            cart_item.quantity = product.stock
            messages.warning(request, f"Adjusted {product.name} quantity to maximum available stock.")
        else:
            cart_item.quantity += quantity
        cart_item.save()
        
    messages.success(request, f"Added {product.name} to your bag.")
    
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return JsonResponse({'status': 'success'})
        
    return redirect('store:cart')

@require_POST
def update_cart(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    quantity = int(request.POST.get('quantity', 1))
    
    cart_obj = get_cart(request)
    cart_item = get_object_or_404(CartItem, cart=cart_obj, product=product)
    
    if quantity <= 0:
        cart_item.delete()
        messages.success(request, f"Removed {product.name} from your bag.")
    elif quantity > product.stock:
        cart_item.quantity = product.stock
        cart_item.save()
        messages.warning(request, f"Adjusted {product.name} quantity to maximum available stock ({product.stock}).")
    else:
        cart_item.quantity = quantity
        cart_item.save()
        messages.success(request, f"Updated {product.name} quantity.")
        
    return redirect('store:cart')

@require_POST
def remove_from_cart(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    cart_obj = get_cart(request)
    cart_item = get_object_or_404(CartItem, cart=cart_obj, product=product)
    cart_item.delete()
    
    messages.success(request, f"Removed {product.name} from your bag.")
    return redirect('store:cart')

@login_required
def checkout(request):
    cart_obj = get_cart(request)
    cart_items = cart_obj.items.all()
    
    if not cart_items.exists():
        messages.error(request, "Your bag is empty. Please add items to your bag before checking out.")
        return redirect('store:product_list')
        
    if request.method == 'POST':
        address = request.POST.get('address')
        city = request.POST.get('city')
        postal_code = request.POST.get('postal_code')
        
        if not all([address, city, postal_code]):
            messages.error(request, "Please fill in all delivery details.")
            return render(request, 'store/checkout.html')
            
        # Calculate total price
        total_price = sum(item.total_price for item in cart_items)
        
        # Create Order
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
        
        # Move items to OrderItem & deduct stock
        for item in cart_items:
            OrderItem.objects.create(
                order=order,
                product=item.product,
                price=item.product.price,
                quantity=item.quantity
            )
            item.product.stock -= item.quantity
            item.product.save()
            
        # Clear Cart
        cart_items.delete()
        
        messages.success(request, f"Thank you! Your order #{order.id} was placed successfully.")
        return redirect('users:profile')
        
    return render(request, 'store/checkout.html')

def about(request):
    return render(request, 'store/about.html')

def contact(request):
    return render(request, 'store/contact.html')

def frontend_index(request, *args, **kwargs):
    return render(request, 'index.html')


