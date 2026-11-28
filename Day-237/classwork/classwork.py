# 1) შექმენი კლასი CurrencyConverter, რომელსაც ექნება კურსები USD_TO_GEL = 2.75, EUR_TO_GEL = 3.00. დაამატეთ სტატიკური მეთოდები:
# to_gel() რომელიც დოლარს ან ევროს გადმოიყვანს ლარში, უცნობი ვალუტის შემთხვევაში კი გამოიტანს ValueError-ს.
# from_gel() - ლარს გადაიყვანს მითითებულ ვალუტაში. 
# class CurrencyConverter:
#     @staticmethod
#     def from_gel(inp1, inp2):
#         if inp1 == "დოლარი":
#             return inp2 * 2.75
#         elif inp1 == "ევრო":
#             return inp2 * 3
#         else:
#             return ValueError
#     def to_gel(inp1, inp2):
#         if inp1 == "დოლარი":
#             return inp2 / 2.75
#         elif inp1 == "ევრო":
#             return inp2 / 3
#         else:
#             return ValueError

# print(CurrencyConverter.from_gel("დოლარი", 10))
# print(CurrencyConverter.from_gel("ევრო", 10))
# print(CurrencyConverter.to_gel("დოლარი", 10))
# print(CurrencyConverter.to_gel("ევრო", 10))

# 2) შექმენით კლასი FileHelper, რომელსაც ექნება შემდეგი სტატიკური მეთოდები:
# get_extension(), რომელიც აბრუნებს ფაილის გაფართოებას (მაგ. 'report.pdf' -> 'pdf', 'doc.docx' -> 'docx'.) თუ გაილს გაფარეთოება არ აქვს, აბრუნებს ცარიელ სტრინგს.
# is_image(), რომელიც ამოწმებს ემთხვევა თუ არა ფაილის გაფართოება ჩამოთვლილთაგან ერთ-ერთს. თუ ემთხვევა ეს იმას ნიშნავს, რომ ფაილი არის ფოტოს ტიპის და აბრუნებს მნიშვნელობა True-ს, სხვა შემთხვევაში False-ს. 
# 'png', 'jpg', 'jpeg', 'gif', 'webp'
# class FileHelper:
#     @staticmethod
#     def get_extension(text):
#         if "." not in text or text.endswith("."):
#             return "text dont have extension"
#         return text.split(".")[-1]
#     def is_image(file):
#         img_ex = ['png', 'jpg', 'jpeg', 'gif', 'webp']
#         ex = FileHelper.get_extension(file)
#         return ex in img_ex

# print(FileHelper.get_extension("photo.png"))
# print(FileHelper.get_extension("photo.gif"))
# print(FileHelper.is_image("photo.jpg"))
# print(FileHelper.is_image("report.pdf"))

# 3) შექმენით კლასი FileHelper, რომელსაც ექნება შემდეგი სტატიკური მეთოდები:
# get_extension(), რომელიც აბრუნებს ფაილის გაფართოებას (მაგ. 'report.pdf' -> 'pdf', 'doc.docx' -> 'docx'.) თუ გაილს გაფარეთოება არ აქვს, აბრუნებს ცარიელ სტრინგს.

# is_office(), რომელიც ამოწმებს ემთხვევა თუ არა ფაილის გაფართოება ჩამოთვლილთაგან ერთ-ერთს. თუ ემთხვევა ეს იმას ნიშნავს, რომ ფაილი არის ფოტოს office აპლიკაციის და აბრუნებს მნიშვნელობა True-ს, სხვა შემთხვევაში False-ს. 
# 'docx', 'pptx', 'xlsx'
class FileHelper:
    @staticmethod
    def get_extension(text):
        if "." not in text or text.endswith("."):
            return "text dont have extension"
        return text.split(".")[-1]
    def is_image(file):
        img_ex = ['png', 'jpg', 'jpeg', 'gif', 'webp']
        ex = FileHelper.get_extension(file)
        return ex in img_ex
    def is_office(file):
        img_ex = ['docx', 'pptx', 'xlsx']
        ex = FileHelper.get_extension(file)
        return ex in img_ex


print(FileHelper.get_extension("photo.png"))
print(FileHelper.get_extension("photo.gif"))
print(FileHelper.is_image("photo.jpg"))
print(FileHelper.is_image("report.pdf"))
print(FileHelper.is_office("word.docx"))
print(FileHelper.is_office("photo.png"))