# შექმენით Car კლასი. გადაეცით თვისებები: brand, model, color, horsePower.
# შექმენით მეთოდები: display_brand(), display_model() და display_color_and_HP().

# შექმენით მინიმუმ ორი ონსტანცია და ორივე მათგანიდან გამოიტანეთ ტერმინალში მათი თვისებებიც და მეთოდებიც 
# class Car:
#     def __init__(self, brand, model, color, horsePower):
#         self.brand = brand
#         self.model = model
#         self.color = color
#         self.horsePower = horsePower

#     def display_brand(self):
#         return f"car's brand is {self.brand}"

#     def display_model(self):
#         return f"car's model is {self.model}"

#     def display_color_and_HP(self):
#         return f"car's color and horsePower are {self.color} and {self.horsePower}"

# carInf = Car("BMW", "m4", "black", 330)

# print(carInf.brand)
# print(carInf.model)
# print(carInf.color)
# print(carInf.horsePower)
# print(carInf.display_brand())
# print(carInf.display_model())
# print(carInf.display_color_and_HP())

# 2) შექმენით კლასი Vehicle. გადაეცით თვისებები: color, year, model.
# Vehicle-ს ჰყავდეს 2 Child: Motorcycle და Bike. Inheritence-ის მეშვეობით მიაწოდეთ იგივე თვისებები და გამოიტანეთ თითოეული ტერმინალში.
class Vehicle:
    def __init__(self, color, year, model):
        self.color = color
        self.year = year
        self.model = model

class Motorcycle(Vehicle):
    pass

class Bike(Vehicle):
    pass

motorcycle = Motorcycle("green", 2017, "yamaha")
bike = Bike("black", "idk", "idk")

print(motorcycle.color)
print(motorcycle.year)
print(motorcycle.model)

print(bike.color)
print(bike.year)
print(bike.model)