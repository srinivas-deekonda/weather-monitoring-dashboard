
import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from django.http import HttpResponse

# Create your views here.

def home(request):
    return HttpResponse("Django backend is running")


class WeatherApi(APIView):
    def get(self, request):
       city = request.GET.get ("city")
       API_KEY = "ac336ea9eb94a98ba631291652e0ff2a"
       

       url = "https://api.openweathermap.org/data/2.5/weather"

       params = {
           "q" : city,
           "appid" : API_KEY,
           "units" : "metric",
       }

       res = requests.get(url,params=params)
       data = res.json()

       return Response(data)
    

