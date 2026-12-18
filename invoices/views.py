from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import render


def home(request):
    return render(request, 'invoices/home.html')

@api_view(['GET'])
def api_home(request):
    return Response({
        'message': 'Welcome to InvoiceFlow API!',
        'status': 'success'
    })
