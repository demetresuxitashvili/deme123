# 1) კომენტარის სახით ახსენით, რას ეწოდება Inheritence? 
# რამდენი ტიპის Inheritence არსებობს? ახსენით თითოეული მათგანი სიტყვიერად.
# ინჰერითენსი არის მემკვიდრეობა და არსებობს ორი ტიპის ინჰერითენსი მულტი ლეველი და მულტიფლე ლეველი მულტი ლეველი არის მემკვიდრეობით გადაცემა თვისებების მაგ:
# class Vechile
# class Car(Vechile)
# clss Bike(Car)
# class Moped(Bike)

# და ესაა მულტიფლ ლეველეი
# class A
# claas B
# class C(A, B)

# 2) Multi level Inheritance

# შექმენით კლასი Gadgets, რომელსაც ეყოლება შვილი კლასი Phone-ი. 
# აიღეთ Phone კლასი, დაუმატეთ რამდენიმე თვისება და ერთი მეთოდი, რომელიც გამოიტანს: 'Calling'-ს. და მშობელ კლასად გადაეცით Ios და Android კლასებს
# class Gadgets:
#     def __init__(self, name):
#         self.name = name

# class Phone(Gadgets):
#     def __init__(self, name, model):
#         self.name = name
#         self.model = model

#     def call(self):
#         return f"{self.name} {self.model} is calling"

# class Ios(Phone):
#     pass

# class Android(Phone):
#     pass

# ios = Ios("iphone", "13")
# android = Android("samsung", "s25 ultra")

# print(ios.name)
# print(ios.model)
# print(ios.call())

# print(android.name)
# print(android.model)
# print(android.call())


# 3) Multiple Level Inheritence

# შექმენით კლასი VacuumCleaner, რომელსაც ექნება Vacuum მეთოდი.
# ასევე, შექმენით Robot კლასი, რომელსაც ექნება DetectObstacle მეთოდი.
# საბოლოოდ, შექმენით RobotVacuum კლასი, რომელიც მიიღებს VacuumCleaner და Robot -ის მეთოდებს მემკვიდრეობით.
# class VacuumCleaner:
#     def __init__(self):
#         pass

#     def Vacnum(self):
#         return "nothing"

# class Robot:
#     def __init__(self):
#         pass

#     def DetectObstacle(self):
#         return "nothing"

# class RobotVacuum(VacuumCleaner, Robot):
#     def __init__(self):
#         pass

# lstn = RobotVacuum("")

# print(RobotVacuum.Vacnum())
# print(RobotVacuum.DetectObstacle)