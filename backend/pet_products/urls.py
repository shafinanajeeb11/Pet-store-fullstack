from django.urls import path
from .views import pet_list, pet_detail
from . import views
urlpatterns = [
    path('pets/', views.pet_list),
    path('pets/<int:id>/', views.pet_detail),
]
