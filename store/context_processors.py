from .models import Cart, CartItem
from django.db.models import Sum

def cart(request):
    cart_items = []
    cart_total = 0
    cart_item_count = 0
    
    if request.user.is_authenticated:
        cart_obj, created = Cart.objects.get_or_create(user=request.user)
        # Merge anonymous cart if exists
        session_key = request.session.session_key
        if session_key:
            anon_cart = Cart.objects.filter(session_id=session_key).first()
            if anon_cart:
                for item in anon_cart.items.all():
                    user_item, item_created = CartItem.objects.get_or_create(
                        cart=cart_obj,
                        product=item.product,
                        defaults={'quantity': item.quantity}
                    )
                    if not item_created:
                        user_item.quantity += item.quantity
                        user_item.save()
                anon_cart.delete()
    else:
        if not request.session.session_key:
            request.session.create()
        session_key = request.session.session_key
        cart_obj, created = Cart.objects.get_or_create(session_id=session_key)

    if cart_obj:
        cart_items = cart_obj.items.all().select_related('product', 'product__category', 'product__brand')
        # Sum quantities
        cart_item_count = cart_items.aggregate(total_qty=Sum('quantity'))['total_qty'] or 0
        # Calculate total price
        cart_total = sum(item.total_price for item in cart_items)
        
    return {
        'cart_items': cart_items,
        'total_price': cart_total,  # matches templates referencing total_price
        'cart_item_count': cart_item_count
    }
