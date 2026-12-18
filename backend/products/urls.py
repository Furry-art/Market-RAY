from django.contrib import admin
from django.urls import path
from . import views

urlpatterns = [
    path("products/", views.get_products, name="get_products"),
    path("register/", views.register_user, name="register_user"),
    path("login/", views.login_user, name="login_user"),
    path("cart/remove/<int:item_id>/", views.delete_cart, name="delete_cart"),
    path("cart/add/", views.add_cart, name="add_cart"),
    path("cart/", views.get_cart, name="get_user_cart"),
]
