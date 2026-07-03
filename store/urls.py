from django.urls import path
from . import views, api_views

app_name = 'store'

urlpatterns = [
    path('', views.frontend_index, name='home'),
    path('products/', views.frontend_index, name='product_list'),
    path('collections/', views.frontend_index, name='collections'),
    path('products/<slug:slug>/', views.frontend_index, name='product_detail'),
    path('cart/', views.frontend_index, name='cart'),
    path('cart/add/<int:product_id>/', views.add_to_cart, name='add_to_cart'),
    path('cart/update/<int:product_id>/', views.update_cart, name='update_cart'),
    path('cart/remove/<int:product_id>/', views.remove_from_cart, name='remove_from_cart'),
    path('checkout/', views.frontend_index, name='checkout'),
    path('about/', views.frontend_index, name='about'),
    path('contact/', views.frontend_index, name='contact'),

    # API endpoints
    path('api/products/', api_views.api_product_list, name='api_product_list'),
    path('api/products/<slug:slug>/', api_views.api_product_detail, name='api_product_detail'),
    path('api/categories/', api_views.api_categories, name='api_categories'),
    path('api/cart/', api_views.api_cart_detail, name='api_cart_detail'),
    path('api/cart/add/<int:product_id>/', api_views.api_add_to_cart, name='api_add_to_cart'),
    path('api/cart/update/<int:product_id>/', api_views.api_update_cart, name='api_update_cart'),
    path('api/cart/remove/<int:product_id>/', api_views.api_remove_from_cart, name='api_remove_from_cart'),
    path('api/checkout/', api_views.api_checkout, name='api_checkout'),
]
