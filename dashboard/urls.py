from django.urls import path
from . import views

app_name = 'dashboard'

urlpatterns = [
    path('', views.dashboard_home, name='home'),
    path('products/', views.manage_products, name='products'),
    path('products/delete/<int:product_id>/', views.delete_product, name='delete_product'),
    path('orders/', views.manage_orders, name='orders'),
    path('orders/export/', views.export_orders_csv, name='export_orders_csv'),
    path('orders/update/<int:order_id>/', views.update_order_status, name='update_order_status'),
    path('users/', views.manage_users, name='users'),
    path('users/delete/<int:user_id>/', views.delete_user, name='delete_user'),
    path('users/export/', views.export_users_csv, name='export_users_csv'),
]
