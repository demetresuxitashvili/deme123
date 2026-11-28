# 1) რას ეწოდება Level 2 data hiding? (მაგალითებიც მოიყვანეთ)
# level 2 არის უფრო დაცული ლეველ ერთზე რამე რომ შეინახო სიტყვაზე პაროლი ლეველ 2 პაროლი უფრო დაცული იქნება და ვერ გაგიტეხავენ თან ორი გზა აქ ენქაპსულაციით და ენკაფსულაციის გარეშე
# მაგალითები:
# გზა 1

# class Password:
#     def __init__(self, password):
#         self._password = password
#     def hidenDIsplay(self):
#         return self._password

# user = Password("deme123")

# print(user._password)
# print(user.hidenDIsplay())

# # გზა 2

# class Password:
#     def __init__(self, password):
#         self.__password = password
#     def hidenDIsplay2(self):
#         return self.__password

# user2 = Password("deme123")

# print(user2._Password__password)
# print(user2.hidenDIsplay2())

# 2) რა განსხვავებაა Level 1 და Level 2 data Hiding-ს შორის?
# პირველი ის განსხვავებაა რომ ლეველ 1-ი უფრო მარტივად არის შესაძლებელი რომ გატეხონ და ლეველ ორი უფრო რთული, მეორე ისაა რომ გამოძახებაა აქვთ სხვანაირი და მესამე ისაა რომ ლეველ 1-ი იწერება ესე _ ერთი ქვედა ტირეთი ხოლო ლეველ 2-ი __ ესე ორი ქვედა ტირეთი

# 3) თქვენი სიტყვებით ახსენით რა არის Encapsulation პრინციპი.
# ენკაპსულაციის პრინციპი ეწოდება როდესაც კლასის შიგნით ვიყენებთ ხოლო თუ კლასის გარეთ ეს ენკაპსულაციის პრინციპი ირღვევა

# 4) დაწერეთ რას ნიშნავს name mangling და რომელ კონკრეტულ შემთხვევებში გვჭირდება მისი გამოყენება.
# ჩვენ ვისწავლეთ ორი ტიპის გამოძახება ნამე მენგლინგი და მეთოდით ნამე მანგლიგი არის ეგრევე პრინტით რო ვიძახებთ მაგ:
# print(user2._Password__password)
# ჯერ ვწერთ ინსტანციის სახელს შემდეგ ._ შემდეგ კლასის სახელს და __ და კონსტრუქციის მნიშვნელობას ეს ლეველ 2-ზე და ლეველ 1 -ზე ორი გზაა ნამე მანგლინგის მაგ:
# print(user2._Password_password)
# იგივეა ოღონდ ლეველ 1-ზე
# და ესაა მეორე გზა ნამე მენგლინგის
# print(user._password)

# 5) შექმენით UserInfo კლასი. მიანიჭეთ ატრიბუტები: name, surname, age, address.
# პირველი დონის მონაცემთა დაფარვით - დაფარეთ age და address. შემდეგ გამოიძახეთ იგი ორივე ნასწავლი გზით.
# class UserInfo:
#     def __init__(self, name, surename, age, address):
#         self.name = name
#         self.surename = surename
#         self._age = age
#         self._address = address
#     def typeAge(self):
#         return self._age
#     def typeAddress(self):
#         return self._address

# user3 = UserInfo("demetre", "sukhitashvili", 22, "gori")

# # გზა 1
# print(user3._age)
# print(user3._address)

# # გზა 2
# print(user3.typeAge())
# print(user3.typeAddress())

# 6) შექმენით Bank კლასი. მიეცით ატრიბუტები: account_name, balance. აქედან account_name დაფარეთ (Level 1), ხოლო balance (Level 2) Hiding-ით. account_name გამოიძახეთ ფუნქციაში დაძახების გზით, balance კი name mangling-ით. 
# class Bank:
#     def __init__(self, account_name, balance):
#         self._account_name = account_name
#         self.__balance = balance
#     def typeAccName(self):
#         return self._account_name

# user = Bank("demetre", "210$")

# # ფუნქციით
# print(user.typeAccName())
# # name mangling-ით
# print(user._Bank__balance)

# 7) შექმენით Book კლასი და გადაეცით: author, bookName, pageAmount. author დამალეთ Level 1-ით. pageAmount კი Level 2-ით. ავტორი გამოიძახეთ კლასის გარეთ (მეთოდის გარეშე). pageAmount კი როგორც მეთოდით, ასევე name mangling-ით. კლასში ასევე შექმენით display_pages მეთოდი, რომელსაც უნდა იყოს Private მეთოდი და აბრუნებდეს pageAmount კუთვნილებას. display_pages მეთოდი name mangling-ით გამოიძახეთ.
class Book:
    def __init__(self, authorName, bookName, pageAmount):
        self._authorName = authorName
        self.bookName = bookName
        self.__pageAmount = pageAmount
    def __display_pages(self):
        return self.__pageAmount

book = Book("david goggins", "cant hurt me", 450)

print(book._author)
print(book.bookName)
print(book._Book__display_pages)