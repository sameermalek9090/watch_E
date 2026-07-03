from django.urls import path
from . import views, api_views
from store.views import frontend_index

app_name = 'users'

urlpatterns = [
    path('login/', frontend_index, name='login'),
    path('register/', frontend_index, name='register'),
    path('logout/', views.logout_view, name='logout'),
    path('profile/', frontend_index, name='profile'),
    path('wishlist/', frontend_index, name='wishlist'),
    path('wishlist/add/<int:product_id>/', views.add_to_wishlist, name='add_to_wishlist'),
    path('wishlist/remove/<int:product_id>/', views.remove_from_wishlist, name='remove_from_wishlist'),

    # API endpoints
    path('api/auth/status/', api_views.api_auth_status, name='api_auth_status'),
    path('api/auth/login/', api_views.api_login, name='api_login'),
    path('api/auth/register/', api_views.api_register, name='api_register'),
    path('api/auth/logout/', api_views.api_logout, name='api_logout'),
    path('api/auth/profile/update/', api_views.api_update_profile, name='api_update_profile'),
    path('api/auth/orders/', api_views.api_user_orders, name='api_user_orders'),
    path('api/wishlist/', api_views.api_wishlist, name='api_wishlist'),
    path('api/wishlist/add/<int:product_id>/', api_views.api_add_to_wishlist, name='api_add_to_wishlist'),
    path('api/wishlist/remove/<int:product_id>/', api_views.api_remove_from_wishlist, name='api_remove_from_wishlist'),
]
