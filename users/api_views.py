from django.http import JsonResponse
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import ensure_csrf_cookie
from django.contrib.auth.decorators import login_required
from .models import Wishlist, UserProfile
from store.models import Product, Order
import json

@ensure_csrf_cookie
def api_auth_status(request):
    if request.user.is_authenticated:
        profile_obj, created = UserProfile.objects.get_or_create(user=request.user)
        return JsonResponse({
            'isAuthenticated': True,
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'last_name': request.user.last_name,
            'phone': profile_obj.phone,
            'is_staff': request.user.is_staff
        })
    return JsonResponse({'isAuthenticated': False})

@require_POST
def api_login(request):
    try:
        body = json.loads(request.body)
        username = body.get('username')
        password = body.get('password')
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid request data'}, status=400)
        
    user = authenticate(request, username=username, password=password)
    if user is not None:
        login(request, user)
        profile_obj, created = UserProfile.objects.get_or_create(user=user)
        return JsonResponse({
            'status': 'success',
            'user': {
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'phone': profile_obj.phone,
                'is_staff': user.is_staff
            }
        })
    else:
        return JsonResponse({'error': 'Invalid username or password'}, status=400)

@require_POST
def api_register(request):
    try:
        body = json.loads(request.body)
        first_name = body.get('first_name')
        last_name = body.get('last_name')
        email = body.get('email')
        username = body.get('username')
        password = body.get('password')
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid request data'}, status=400)
        
    if not all([first_name, last_name, email, username, password]):
        return JsonResponse({'error': 'All fields are required'}, status=400)
        
    if User.objects.filter(username=username).exists():
        return JsonResponse({'error': 'Username is already taken'}, status=400)
        
    if User.objects.filter(email=email).exists():
        return JsonResponse({'error': 'Email is already registered'}, status=400)
        
    user = User.objects.create_user(
        username=username,
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name
    )
    login(request, user)
    profile_obj, created = UserProfile.objects.get_or_create(user=user)
    
    return JsonResponse({
        'status': 'success',
        'user': {
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'phone': profile_obj.phone,
            'is_staff': user.is_staff
        }
    })

@require_POST
def api_logout(request):
    logout(request)
    return JsonResponse({'status': 'success'})

@login_required
@require_POST
def api_update_profile(request):
    try:
        body = json.loads(request.body)
        first_name = body.get('first_name')
        last_name = body.get('last_name')
        phone = body.get('phone')
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid request data'}, status=400)
        
    request.user.first_name = first_name
    request.user.last_name = last_name
    request.user.save()
    
    profile_obj, created = UserProfile.objects.get_or_create(user=request.user)
    profile_obj.phone = phone
    profile_obj.save()
    
    return JsonResponse({
        'status': 'success',
        'user': {
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'last_name': request.user.last_name,
            'phone': profile_obj.phone,
            'is_staff': request.user.is_staff
        }
    })

@login_required
def api_user_orders(request):
    orders = Order.objects.filter(user=request.user).order_by('-created_at')
    data = []
    for order in orders:
        items = [{
            'product_name': item.product.name,
            'quantity': item.quantity,
            'price': str(item.price)
        } for item in order.items.all().select_related('product')]
        
        data.append({
            'id': order.id,
            'created_at': order.created_at.strftime("%Y-%m-%d %H:%M"),
            'status': order.status,
            'total_price': str(order.total_price),
            'items': items
        })
    return JsonResponse({'orders': data})

@login_required
def api_wishlist(request):
    items = Wishlist.objects.filter(user=request.user).select_related('product', 'product__brand')
    data = []
    for item in items:
        images = [img.image.url for img in item.product.images.all()]
        main_image = item.product.images.filter(is_main=True).first()
        main_image_url = main_image.image.url if main_image else (images[0] if images else None)
        
        data.append({
            'id': item.id,
            'product': {
                'id': item.product.id,
                'name': item.product.name,
                'slug': item.product.slug,
                'brand': item.product.brand.name,
                'price': str(item.product.price),
                'main_image': main_image_url
            }
        })
    return JsonResponse({'wishlist_items': data})

@login_required
@require_POST
def api_add_to_wishlist(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    wishlist_item, created = Wishlist.objects.get_or_create(user=request.user, product=product)
    return JsonResponse({'status': 'success', 'created': created})

@login_required
@require_POST
def api_remove_from_wishlist(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    Wishlist.objects.filter(user=request.user, product=product).delete()
    return JsonResponse({'status': 'success'})
