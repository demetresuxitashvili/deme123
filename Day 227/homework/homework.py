# 1) რა არის Data hiding პითონში? მოიყვანეთ მაგალითები, რა შემთხვევაშიც შეიძლება გამოგვადგეს ამ პრინციპის გამოყენება.
# data hiding გვეხმარება სიტყვაზე გვაქვს საკრედიტო კარტა და არ უნდა დაინახოს არავინ შენი საკრედიტო კარტის რიცხვი და დავუწერთ _ და ამას აქვს თავის გამოძახების წესი

# 2) რას ეწოდება Level 1 data hiding? (მაგალითებიც მოიყვანეთ)
# ლეველ 1 დეითა ჰაიდინგი გვანიშნებს რამდენადაა დაცული ჩვენი ეს დამალული ნებისმიერი რამ მაგალითად _ რო ვწერთ არის ლეველ1 და ცოტატი უფრო რთულია ჩვეულებრივზე და ლეველ ორზე ვწერთ ასე __ და უფრო რთულია გაშიფრვა

# 3) შექმენით UserInfo კლასი. მიანიჭეთ ატრიბუტები: name, surname, age, address.
# პირველი დონის მონაცემთა დაფარვით - დაფარეთ age და address. შემდეგ გამოიძახეთ იგი ორივე ნასწავლი გზით.
# class UserInfo:
#     def __init__(self, name, surename, age, address):
#         self.name = name
#         self.surename = surename
#         self._age = age
#         self._address = address
#     def hidenDisplay(self):
#         return f"your age is {self._age} and your address is {self._address}"

# user = UserInfo("demetre", "sukhitashvili", 21, "gori")

# print(user.name)
# print(user.surename)
# print(user._age)
# print(user._address)
# print(user.hidenDisplay())

# 4) შექმენით Bank კლასი. მიეცით ატრიბუტები: account_name, balance. აქედან account_name და balance Level 1 Hiding-ით დაფარეთ. account_name გამოიძახეთ ფუნქციაში დაძახების გზით, balance-კი პირდაპირ.
# class Bank:
#     def __init__(self, account_name, balance):
#         self._account_name = account_name
#         self._balance = balance
#     def hidenDisplay(self):
#         return f"your account name is {self._account_name}"

# user = Bank("demesu", "idk")

# print(user.hidenDisplay())
# print(f"and balance is {user._balance}")