# 1) შექმენი კლასი FormatHelper და გაუწერე staticmethod-ები:
# seconds_to_hms(total_seconds). გადაჰყავს წამები "HH:MM:SS" ფორმატში (მაგ., 3665 -> "01:01:05"). თუ total_seconds < 0, გამოიტანოს ValueError.
# format_price(amount, currency), აბრუნებს გასუფთავებულ string-ს ორი ათწილადი რიცხვით და ვალუტით (მაგ., 12.5 და "GEL" -> "12.50 GEL").
# class FormatHelper:
#     @staticmethod
#     def seconds_to_hms(total_second):
#         if total_second < 0:
#             raise ValueError("total_second < 0")
#         hours = total_second // 3600
#         minuts = (total_second %  3600) // 60
#         seconds = total_second % 60
#         return f"{hours:02d}:{minuts:02d}:{seconds:02d}"
#     def format_price(ammount, currency):
#         return f"{ammount}.{currency}"

# print(FormatHelper.seconds_to_hms(3129))
# print(FormatHelper.format_price(1233, "gel"))

# 2) შექმენი კლასი და გაუწერე staticmethod-ები:
# mask_card(card_number), მალავს ბარათის ნომრის ყველა ციფრს, გარდა ბოლო 4-ისა (მაგ., "4169738812345678" ან "4169 7388 1234 5678" -> "**** **** **** 5678")ს, is_valid_pin(pin) - ამოწმებს შედგება თუ არა პინ-კოდი ზუსტად 4 ან 6 ციფრისგან (მხოლოდ ციფრები, გამოტოვებების გარეშე).
# class Card:
#     @staticmethod
#     def mask_card(card_number):
#         return f"**********{(str(card_number)[-4])}{str(card_number)[-3]}{str(card_number)[-2]}{str(card_number)[-1]}"
#     def is_valid_pin(pin):
#         if len(str(pin)) == 4 or len(str(pin)) == 6:
#             return True
#         return False

# print(Card.mask_card(1232231231))
# print(Card.mask_card(1241241424214214114))
# print(Card.is_valid_pin(1241))
# print(Card.is_valid_pin(124112))
# print(Card.is_valid_pin(12411261231231))

# 3) შექმენი კლასი MathHelper და გაუწერე staticmethod-ები:
# is_even(number) - აბრუნებს True, თუ რიცხვი ლუწია და False თუ კენტი.

# clamp(value, min_val, max_val) ზღუდავს value-ს [min_val, max_val] შუალედში: თუ min_val-ზე ნაკლებია, აბრუნებს min_val-ს; თუ max_val-ზე მეტია, აბრუნებს max_val-ს; სხვა შემთხვევაში - თავად value-ს. თუ min_val > max_val, გამოიტანოს ValueError.
# class MathHelper:
#     @staticmethod
#     def clamp(value, min_val, max_val):
#         if min_val > max_val:
#             return ValueError()
#         elif value < min_val:
#             return min_val
#         elif value > max_val:
#             return max_val
#         return value

# print(MathHelper.clamp(10, 12, 20))

# 4) შექმენი კლასი OrderCalculator, რომელსაც ექნება კლასის ატრიბუტი TAX_RATE = 0.18 (18%).
# დაამატე სტატიკური მეთოდები:
# subtotal(prices) — ითვლის ფასების ჯამს. ცარიელი სიის შემთხვევაში აბრუნებს 0.0.
# apply_discount(amount, percent) — აკლებს amount-ს percent პროცენტს (მაგ., 100 და 20 -> 80.0). თუ ფასდაკლება 0-ზე ნაკლებია ან 100-ზე მეტია, გამოიტანოს ValueError.
# total_with_tax(amount) — ითვლის საბოლოო თანხას TAX_RATE-ის დამატებით
