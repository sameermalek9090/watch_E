from django.shortcuts import render, redirect, get_object_or_404
from django.http import HttpResponse
import csv
from django.contrib import messages
from django.contrib.auth.decorators import login_required, user_passes_test
from store.models import Product, Order, Category, Brand
from django.contrib.auth.models import User
from django.db.models import Sum, Count, Q

def is_admin(user):
    return user.is_authenticated and user.is_staff

@user_passes_test(is_admin)
def dashboard_home(request):
    # Statistics
    total_sales = Order.objects.filter(status='Delivered').aggregate(Sum('total_price'))['total_price__sum'] or 0
    total_orders = Order.objects.count()
    pending_orders = Order.objects.filter(status='Pending').count()
    total_users = User.objects.count()
    
    recent_orders = Order.objects.all().order_by('-created_at')[:5]
    top_products = Product.objects.all().order_by('-stock')[:5] # Simple proxy for now

    context = {
        'total_sales': total_sales,
        'total_orders': total_orders,
        'pending_orders': pending_orders,
        'total_users': total_users,
        'recent_orders': recent_orders,
        'top_products': top_products,
    }
    return render(request, 'dashboard/home.html', context)

@user_passes_test(is_admin)
def manage_products(request):
    query = request.GET.get('q', '')
    status_filter = request.GET.get('status', 'All Products')
    
    products = Product.objects.all().order_by('-created_at')
    
    if query:
        products = products.filter(Q(name__icontains=query) | Q(description__icontains=query))
        
    if status_filter == 'Active':
        products = products.filter(is_active=True)
    elif status_filter == 'Draft':
        products = products.filter(is_active=False)
    elif status_filter == 'Out of Stock':
        products = products.filter(stock=0)
        
    context = {
        'products': products,
        'query': query,
        'status_filter': status_filter
    }
    return render(request, 'dashboard/products.html', context)

@user_passes_test(is_admin)
def manage_orders(request):
    query = request.GET.get('q', '')
    status_filter = request.GET.get('status', 'All')
    
    orders = Order.objects.all().order_by('-created_at')
    
    if query:
        orders = orders.filter(
            Q(first_name__icontains=query) | 
            Q(last_name__icontains=query) | 
            Q(email__icontains=query) |
            Q(id__icontains=query)
        )
        
    if status_filter != 'All':
        orders = orders.filter(status=status_filter)
        
    context = {
        'orders': orders,
        'query': query,
        'status_filter': status_filter
    }
    return render(request, 'dashboard/orders.html', context)

@user_passes_test(is_admin)
def manage_users(request):
    query = request.GET.get('q', '')
    role_filter = request.GET.get('role', 'All Users')
    
    users = User.objects.all().order_by('-date_joined')
    
    if query:
        users = users.filter(
            Q(username__icontains=query) | 
            Q(email__icontains=query) | 
            Q(first_name__icontains=query) | 
            Q(last_name__icontains=query)
        )
        
    if role_filter == 'Admin':
        users = users.filter(is_staff=True)
    elif role_filter == 'Customer':
        users = users.filter(is_staff=False, is_superuser=False)
        
    context = {
        'users': users,
        'query': query,
        'role_filter': role_filter
    }
    return render(request, 'dashboard/users.html', context)

@user_passes_test(is_admin)
def delete_product(request, product_id):
    if request.method == 'POST':
        product = get_object_or_404(Product, id=product_id)
        product.delete()
        messages.success(request, f'Product "{product.name}" was successfully deleted.')
    return redirect('dashboard:products')

@user_passes_test(is_admin)
def delete_user(request, user_id):
    if request.method == 'POST':
        user = get_object_or_404(User, id=user_id)
        if user.is_superuser:
            messages.error(request, "Cannot delete a superuser.")
        else:
            user.delete()
            messages.success(request, f'User "{user.username}" was successfully deleted.')
    return redirect('dashboard:users')

@user_passes_test(is_admin)
def export_orders_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="orders.csv"'
    
    writer = csv.writer(response)
    writer.writerow(['Order ID', 'Date', 'Customer', 'Email', 'Status', 'Total'])
    
    orders = Order.objects.all().order_by('-created_at')
    for order in orders:
        writer.writerow([
            f'ORD-{order.id}', 
            order.created_at.strftime("%Y-%m-%d %H:%M"), 
            f'{order.first_name} {order.last_name}', 
            order.email, 
            order.status, 
            order.total_price
        ])
        
    return response

@user_passes_test(is_admin)
def export_users_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="users.csv"'
    
    writer = csv.writer(response)
    writer.writerow(['ID', 'Username', 'Email', 'First Name', 'Last Name', 'Date Joined', 'Is Staff'])
    
    users = User.objects.all().order_by('-date_joined')
    for user in users:
        writer.writerow([
            user.id,
            user.username,
            user.email,
            user.first_name,
            user.last_name,
            user.date_joined.strftime("%Y-%m-%d %H:%M"),
            user.is_staff
        ])
        
    return response

@user_passes_test(is_admin)
def update_order_status(request, order_id):
    if request.method == 'POST':
        order = get_object_or_404(Order, id=order_id)
        status = request.POST.get('status')
        if status in dict(Order.STATUS_CHOICES) or status == 'Cancelled':
            order.status = status
            order.save()
            messages.success(request, f"Order #{order.id} status updated to {status}.")
        else:
            messages.error(request, "Invalid status selected.")
    return redirect('dashboard:orders')
