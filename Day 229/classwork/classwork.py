# 1) შექმენით Map კლასი. მიანიჭეთ ატრიბუტები: country, city, IP_location.
# მეორე დონის მონაცემთა დაფარვით - დაფარეთ IP_location და შემდეგ გამოიძახეთ იგი ორივე ნასწავლი გზით (მეთოდით და name mangling-ით).
# class Map:
#     def __init__(self, country, city, IP_location):
#         self.country = country
#         self.city = city
#         self.__IP_location = IP_location
#     def hidenDisplay(self):
#         return self.__IP_location

# live = Map("georgia", "gori", 1231312131231231232133123113131)

# 1 გზა
# print(live.hidenDisplay())

# 2 გზა
# print(live._Map__IP_location)

# print("-----------------------------------------")

# 2) შექმენით User_data კლასი. მიეცით ატრიბუტები: name, surname, email, password. აქედან email და პაროლი დაფარეთ (Level 1) და გამოიძახეთ ისინი ფუნქციაში დაძახების გზით. შექმენით ორი ცალკეული ფუნქცია display_email და display_password, ორივე დაფარეთ Level 2 hiding-ით და შემდეგ print- ში გამოიძახეთ.
class User_data:
    def __init__(self, name, surename, email, password):
        self.name = name
        self.surename = surename
        self._email = email
        self._password = password
    def __displayEmail(self):
        return self._email
    def __displayPassword(self):
        return self._password

user = User_data("demetre", "sukhitashvili", "sukhitademe@gmail.com", "adwjadjajjqdqd")

print(user.name)
print(user.surename)
print(user._User_data__displayEmail())
print(user._User_data__displayPassword())