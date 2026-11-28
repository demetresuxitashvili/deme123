# 1) შექმენი კლასი MathUtils.
# დაწერე @staticmethod სახელად is_even(number), რომელიც შეამოწმებს, არის თუ არა რიცხვი ლუწი (დააბრუნებს True ან False).
# დაწერე მეორე @staticmethod სახელად factorial(n), რომელიც დააბრუნებს გადაცემული რიცხვის ფაქტორიალს.
# class MathUtils:
#     @staticmethod
#     def is_even(number):
#         if number % 2 == 0:
#             return True
#         else:
#             return False
#     def factorial(n):
#         res = 1
#         for i in range(1, n+1):
#             res = res * i
#         return res

# print(MathUtils.is_even(5))
# print(MathUtils.is_even(4))
# print(MathUtils.factorial(4))
# print(MathUtils.factorial(10))

# 2) შექმენი კლასი Validator.
# დაწერე @staticmethod სახელად is_valid_email(email), რომელიც შეამოწმებს, შეიცავს თუ არა სტრინგი @ და . სიმბოლოებს და  არის თუ არა ცარიელი. მეთოდმა უნდა დააბრუნოს True ან False.
# class Validator:
#     @staticmethod
#     def is_vaild_email(email):
#         if email == "":
#             return "gmail is empty!"
#         elif "@" not in email:
#             return "missing symbols @ !"
#         elif "." not in email:
#             return "missing sumbol . !"
#         else:
#             return "email is success"

# print(Validator.is_vaild_email(""))
# print(Validator.is_vaild_email("sukhita@gmail.com"))
# print(Validator.is_vaild_email("sukhita.com"))
# print(Validator.is_vaild_email("sukhita.com"))
# print(Validator.is_vaild_email("sukhita@gmail"))
# print(Validator.is_vaild_email("sukhita@gmailcom"))

# 3) შექმენი კლასი DateHelper.
# დაწერე @staticmethod სახელად is_leap_year(year), რომელიც დაადგენს, არის თუ არა წელი ნაკიანი (ნაკიანია წელი, რომელიც იყოფა 4-ზე, მაგრამ არ იყოფა 100-ზე, გარდა იმ შემთხვევისა, როცა იყოფა 400-ზე).
# class DateHelper:
#     @staticmethod
#     def is_leap_year(year):
#         if year % 400 == 0:
#             return True
#         elif year % 100 == 0:
#             return False
#         elif year % 4 == 0:
#             return True
#         else:
#             return False

# print(DateHelper.is_leap_year(400))
# print(DateHelper.is_leap_year(450))

# 4) შექმენი კლასი SecurityUtils.
# დაწერე @staticmethod სახელად check_password_strength(password), რომელიც დააბრუნებს "Strong", თუ პაროლი არის მინიმუმ 8 სიმბოლო და შეიცავს როგორც ციფრებს, ასევე ასოებს. წინააღმდეგ შემთხვევაში დააბრუნებს "Weak".
# class SecurityUtils:
#     @staticmethod
#     def check_password_strength(password):
#         digit = False
#         letter = False
#         for i in password:
#             if i.isdigit():
#                 digit = True
#             if i.isalpha():
#                 letter = True
#         if len(password) >= 8 and digit and letter:
#             return "Strong"
#         return "Weak"

# print(SecurityUtils.check_password_strength("demetre"))
# print(SecurityUtils.check_password_strength("demetre1234"))

# 5) შექმენი კლასი TextFormatter.
# დაწერე @staticmethod სახელად clean_text(text), რომელიც ტექსტს ჩამოაცილებს ზედმეტ space-ებს დასაწყისსა და ბოლოში და ყველა ასოს გადაიყვანს lowercase-ში.
# დაწერე @staticmethod სახელად count_words(text), რომელიც დააბრუნებს ტექსტში სიტყვების რაოდენობას.
# class TextFormatter:
#     @staticmethod
#     def clean_text(text):
#         splited_text = text.lower().split(" ")
#         return "".join(splited_text)
#     def count_words(text):
#         return len(text)

# print(TextFormatter.clean_text("D e m e t r e"))
# print(TextFormatter.count_words("demetre"))