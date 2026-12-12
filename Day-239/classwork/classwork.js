// გაქვთ ორი კლასი: class JavaScript და class Python
// class JavaScript-ს უნდა ჰქონდეს კუთვნილებები: developer, yearOfRelease, userCount და მეთოდები: get developer, IncreaseUserCount (რომლის გამოძახებისას 1 უნდა დაემატოს userCount-ს )
// class Python-ს უნდა ჰქონდეს კუთვნილებები: developer, userCount, library და მეთოდები: get library, IncreaseUserCount (რომლის გამოძახებისას 1 უნდა დაემატოს userCount-ს )
// შექმენით Programming_language კლასი, სადაც class JavaScript და class Python-ის საერთო ელემენტებს გააერთიანებთ. შემდეგ ეს კლასები ცალ-ცალკე შექმენით და მემკვიდრეობისა და superის დახმარებით საჭირო ელემენტები მშობელი კლასი Programming_language-სგან გადმოიტანეთ, დანარჩენი კუთვლინებები კი კონსტრუქტორში ინდივიდუალურად ჩაამატეთ.

// საბოლოოთ ორივე კლასის ინსტანციები შექმენით და გამოიძახეთ
class Programming_language{
    constructor(developer, userCount){
        this._developer = developer
        this._userCount = userCount
        this.plusOne = 1
    }
    IncreaseUserCount(){
        this._userCount + this.plusOne
    }
}

class JavaScript extends Programming_language{
    constructor(developer, yearOfRelease, userCount){
        super(developer, userCount)
        this.yearOfRelease = yearOfRelease
        // this.IncreaseUserCount()
    }
    get developer(){
        return this._developer
    }
}

class Python extends Programming_language{
    constructor(developer, library, userCount){
        super(developer, userCount)
        this._library = library
        // this.IncreaseUserCount()
    }
    get library(){
        return this._library
    }
}

const language1 = new JavaScript("demetre", 2018, 2)
const language2 = new Python("demetre", "turtle", 4)

console.log(language1.developer)
console.log(language1.yearOfRelease)
console.log(language1._userCount)
console.log(language1.IncreaseUserCount())