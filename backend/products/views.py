from django.shortcuts import render
from .models import Product, CartItem
from rest_framework.decorators import api_view, permission_classes
from django.http import JsonResponse
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated


@api_view(["GET"])
def get_products(request):
    products = Product.objects.all()
    data = [{
        "id": item.id,
        "title": item.title,
        "price": item.price,
        "description": item.description,
        "image": request.build_absolute_uri(item.image.url) if item.image else None,
        }
    for item in products
    ]
    return Response(data)

@api_view(["POST"])
def register_user(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({"error": "Заполните оба поля"}, status=400)

    if User.objects.filter(username=username):
        return Response({"error": "Такой пользователь занят"}, status=400)

    user = User.objects.create_user(username=username, password=password)
    token = Token.objects.create(user=user)
    return Response({"token": token.key, "username": user.username})

@api_view(["POST"])
def login_user(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)
    if not user:
        return Response({"error": "Логин или пароль не верный"}, status=400)

    token, _ = Token.objects.get_or_create(user=user)
    return Response({"token": token.key, "username": user.username}, status=200)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_cart(request):
    items = CartItem.objects.filter(user=request.user)
    data = [{
        "id": item.id,
        "title": item.product.title,
        "price": item.product.price,
        "description": item.product.description,
        "image": request.build_absolute_uri(item.product.image.url) if item.product.image else None,
        "count": item.count
        }
        for item in items
    ]
    return Response(data)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_cart(request):
    product_id = request.data.get("product_id")
    product = Product.objects.get(id=product_id)

    cart_item, created = CartItem.objects.get_or_create(user=request.user, product=product)
    if not created:
        cart_item.count +=1
        cart_item.save()    
    return Response({"message":"Товар добавлен"})

@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_cart(request, item_id):
    CartItem.objects.filter(id=item_id, user=request.user).delete()
    return Response({"message": "Товар удален"})
