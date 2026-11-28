# 3) შექმენი კლასი Student, რომელსაც ექნება ატრიბუტები name და age. შექმენი კლასის ცვლადი total_students = 0. ყოველ ჯერზე, როდესაც ახალი სტუდენტი შეიქმნება (__init__), total_students უნდა გაიზარდოს 1-ით.
# class Student:
#     total_student = 0
#     def __init__(self, name, age):
#         self.name = name
#         self.age = age
#         self.plus()

#     @classmethod
#     def plus(cls):
#         cls.total_student += 1

# instancia = Student('demetre', 11)

# print(instancia.total_student)

# 4) შექმენი კლასი Book ატრიბუტებით: title, author, year. დაწერე @classmethod სახელად from_string, რომელიც მიიღებს სტრიქონს ფორმატით: "Title - Author - Year" (მაგალითად: "1984 - George Orwell - 1949"), დაშლის მას და დააბრუნებს Book კლასის ახალ ობიექტს.
# class Book:
#     def __init__(self, title, author, year):
#         self.title = title
#         self.author = author
#         self.year = year
#     @classmethod
#     def from_string(cls, title, author, year):
#         return f"{title} - {author} - {year}"

# bookName = Book("george orwell", "idk", 1949)

# print(Book.from_string("george orwell", "idk", 1949))
# print(bookName.title)
# print(bookName.author)
# print(bookName.year)

# 5) შექმენი კლასი Temperature, რომლის __init__ ინახავს ტემპერატურას ცელსიუსში (celsius).
# დაწერე @classmethod სახელად from_fahrenheit(cls, fahrenheit), რომელიც მიიღებს ტემპერატურას ფარენჰეიტში, გადაიყვანს ცელსიუსში (C = (F - 32) * 5/9) და დააბრუნებს Temperature-ის ახალ ობიექტს.
# ვერ გავიგე

# 6) ექმენი კლასი Product ატრიბუტებით name და price.
# კლასს ჰქონდეს ცვლადი discount_rate = 0.0 (0%).
# დაწერე @classmethod სახელად set_discount_rate(cls, new_rate), რომელიც შეცვლის ფასდაკლების პროცენტს ყველა პროდუქტისთვის.
# დაწერე ობიექტის მეთოდი get_discounted_price(), რომელიც დააბრუნებს ფასს ფასდაკლების გათვალისწინებით.
# ვერ გავიგე