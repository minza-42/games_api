export class Game {
    id;
    title;
    genre;
    completed;
    releaseYear;
    constructor(title, genre, releaseYear) {
        this.id = Math.floor(Math.random() * 1000);
        this.title = title;
        this.genre = genre;
        this.completed = false;
        this.releaseYear = releaseYear;
    }
}
