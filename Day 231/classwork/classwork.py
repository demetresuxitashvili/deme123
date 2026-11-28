# 1) შექმენით Movie კლასი(movieTitle, director, year).
# გამოიყენეთ @classmethod, რომ f სტრინგით გამოიტანოთ display_info მეთოდით ფილმის მონაცემები.
class Movie:
    def __init__(self, movieTitle, director, year):
        self.movieTitle = movieTitle
        self.director = director
        self.year = year
    @classmethod
    def displayInfo(cls, movieTitle, director, year):
        return f"movie title is {movieTitle}, director is {director} and {year}"

film = Movie("avengeres", "Joss Whedon", 2016)

print(film.movieTitle)
print(film.director)
print(film.year)
print(Movie.displayInfo("avengeres", "Zoss whedon", 2016))