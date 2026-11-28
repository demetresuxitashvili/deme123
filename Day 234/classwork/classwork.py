# 1) შექმენით Programming_language კლასი და გადაეცით თვისებები: user_count, developed_by
# კლასში დაამატეთ staticmethod, რომელიც მიიღებს name და year პარამეტრს და დაბეჭდავს მსგავს წინადადებას: ეს პროგრამირების ენა შეიქმნა ამა და ამ წელს.
# კლასის გარეთ გამოიძახეთ staticmethod, როგორც ინსტანციის გარეშე - ასევე ინსტანციითაც
class Programing_language:
    def __init__(self, user_count, developed_by):
        self.user_count = user_count
        self.developed_by = developed_by
    @staticmethod
    def display_info(name, year):
        return f"{name} შეიქმნა {year} წელს"

language = Programing_language(10000, "meta")
language2 = Programing_language.display_info("jsx", "idk")

print(language.user_count)
print(language.developed_by)
print(Programing_language.display_info("jsx", "idk"))
print(language2)

# 2) https://www.codewars.com/kata/5fc7caa854783c002196f2cb/train/python
# გავაკეთე