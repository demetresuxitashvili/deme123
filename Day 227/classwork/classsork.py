# 1) შექმენით Map კლასი. მიანიჭეთ ატრიბუტები: country, city, IP_location.
# პირველი დონის მონაცემთა დაფარვით - დაფარეთ IP_location და შემდეგ გამოიძახეთ იგი ორივე ნასწავლი გზით.
# class Map:
#     def __init__(self, country, city, IP_location):
#         self.country = country
#         self.city = city
#         self._IP_location = IP_location
#     def hidenDisplay(self):
#         return f"your ip addres is {self._IP_location}"

# live = Map("georgia", "gori", "idk")

# print(live.country)
# print(live.city)
# print(live._IP_location)
# print(live.hidenDisplay())

# 2) შექმენით BankAccount კლასი. დაამატეთ ატრიბუტები name, surname, id_number, acc_pass. 
# id_number, acc_pass ატრიბუტები Level 1 hiding-ით დააჰაიდეთ და ორივე გამოიტანეთ ორივე ნასწავლი გზით
# class BankAccount:
#     def __init__(self, name, surename, id_number, acc_pass):
#         self.name = name
#         self.surename = surename
#         self._id_number = id_number
#         self._acc_pass = acc_pass
#     def hiddenDisplay(self):
#         return f"your id_number is {self._id_number} and your acc_pass is {self._acc_pass}"

# bank = BankAccount("deme", "sukhitashvili", "idk", "idk")

# print(bank.name)
# print(bank.surename)
# print(bank._id_number)
# print(bank._acc_pass)
# print(bank.hiddenDisplay())