class User {
    constructor(username) {
        this._username = username;   // treated as protected
    }

    getUsername() {
        return this._username;
    }
}

class Admin extends User {
    constructor(username) {
        super(username);
    }

    showUsername() {
        console.log("Username:", super.getUsername());
    }
}

// Create instance
const admin1 = new Admin("Manisha123");
admin1.showUsername();
