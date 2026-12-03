class Character {
    #health;

    constructor(name, health, attackPower, maxParries = 0) {
        this.name = name;
        this.#health = health;
        this.attackPower = attackPower;
        this.parryCount = 0;
        this.maxParries = maxParries;
    }

    get health() {
        return this.#health;
    }

    isAlive() {
        return this.#health > 0;
    }

    takeDamage(amount) {
        this.#health -= amount;
        if (this.#health < 0) {
            this.#health = 0;
        }
    }

    heal(amount) {
        if (this.isAlive()) {
            this.#health += amount;
        }
    }

    tryParry() {
        if (Math.random() < 0.25 && this.parryCount < this.maxParries) {
            this.parryCount++;
            return true;
        }
        return false;
    }

    attack(target) {
        const targetLabel = target.name === "Герой" ? "героя" : target.name;
        console.log(`${this.name} атакує ${targetLabel}!`);
        target.takeDamage(this.attackPower);
    }

    showStatus() {
        console.log(`${this.name}: ${this.#health} HP`);
    }
}

class Player extends Character {
    constructor(name = "Герой") {
        super(name, 100, 20, 2);
        this.inventory = ["меч", "щит", "зілля здоров'я", "залізний шолом"];
        this.skillCooldown = 0;
        this.shieldUsed = false;
        this.potionUsed = false;
    }

    hasItem(itemName) {
        for (let i = 0; i < this.inventory.length; i++) {
            if (this.inventory[i] === itemName) {
                return true;
            }
        }
        return false;
    }

    showStatus() {
        console.log(`Гравець: ${this.name}`);
        console.log(`Здоров'я: ${this.health} HP`);
    }

    showInventory() {
        let itemsList = "";
        for (let i = 0; i < this.inventory.length; i++) {
            itemsList += this.inventory[i];
            if (i < this.inventory.length - 1) {
                itemsList += ", ";
            }
        }
        console.log(`Інвентар гравця: ${itemsList}`);
    }

    attack(target) {
        let currentAttack = this.attackPower;
        let isSkillUsed = false;

        if (this.skillCooldown === 0) {
            currentAttack = this.attackPower * 1.5;
            this.skillCooldown = 7;
            isSkillUsed = true;
        }

        const targetRole = target.name === "Вовк" ? "ворога" : "монстра";
        if (isSkillUsed) {
            console.log(`${this.name} застосовує навичку «Нищівний удар» проти ${targetRole} (${target.name}) на ${currentAttack} шкоди! Перезарядка: 7 раундів.`);
        } else {
            console.log(`${this.name} атакує ${targetRole} (${target.name})!`);
        }

        target.takeDamage(currentAttack, isSkillUsed);
    }

    takeDamage(amount) {
        if (this.tryParry()) {
            console.log(`${this.name} виконує парирування удару! Атаку заблоковано.`);
            return;
        }

        let damage = amount;

        if (this.hasItem("щит") && !this.shieldUsed) {
            this.shieldUsed = true;
            damage -= 5;
            console.log("Герой використовує щит на початку бою та блокує 5 одиниць шкоди!");
        }

        if (this.hasItem("залізний шолом")) {
            damage -= 5;
            console.log("Залізний шолом поглинає 5 одиниць шкоди!");
        }

        if (damage < 0) {
            damage = 0;
        }

        super.takeDamage(damage);
        console.log(`Здоров'я героя: ${this.health} HP`);

        if (this.hasItem("зілля здоров'я") && !this.potionUsed && this.isAlive() && this.health <= 80) {
            this.potionUsed = true;
            const healAmount = 15;
            this.heal(healAmount);
            console.log(`Здоров'я знизилося! Герой випиває зілля здоров'я та відновлює ${healAmount} HP (тепер ${this.health} HP).`);
        }
    }

    reduceCooldown() {
        if (this.skillCooldown > 0) {
            this.skillCooldown--;
        }
    }
}

class Monster extends Character {
    constructor(name = "Гоблін", health = 80, attackPower = 15, maxParries = 1, canEnrage = true) {
        super(name, health, attackPower, maxParries);
        this.isEnraged = false;
        this.canEnrage = canEnrage;
        this.isActive = true;
        this.hasJoined = true;
    }

    showStatus() {
        console.log(`Монстр: ${this.name}`);
        console.log(`Здоров'я: ${this.health} HP`);
    }

    takeDamage(amount, isUnblockable = false) {
        if (!isUnblockable && this.tryParry()) {
            console.log(`${this.name} виконує парирування удару! Блокування удару пройшло успішно.`);
            return;
        }

        super.takeDamage(amount);
        const healthLabel = this.name === "Вовк" ? "Здоров'я вовка" : "Здоров'я монстра";
        console.log(`${healthLabel}: ${this.health} HP`);

        if (!this.isAlive() && this.name === "Вовк") {
            this.isActive = false;
            console.log(`${this.name} переможений!`);
            return;
        }

        if (this.canEnrage && this.isAlive() && this.health <= 40 && !this.isEnraged) {
            this.isEnraged = true;
            this.attackPower += 10;
            console.log(`${this.name} впадає в лють! Його сила атаки зросла до ${this.attackPower}!`);
        }
    }
}

const player = new Player("Герой");
const monster = new Monster("Гоблін", 80, 15, 1, true);
const wolf = new Monster("Вовк", 35, 5, 0, false);
wolf.isActive = false;
wolf.hasJoined = false;

console.log("Гра «Битва з монстром»");
console.log();
player.showStatus();
console.log();
monster.showStatus();
console.log();
player.showInventory();

let round = 1;

while (player.isAlive() && (monster.isAlive() || wolf.isAlive())) {
    console.log();
    console.log(`=== Раунд ${round} ===`);

    if (wolf.isActive && wolf.isAlive()) {
        player.attack(wolf);
    } else {
        player.attack(monster);
        if (!wolf.hasJoined && monster.isAlive() && monster.health < 80) {
            wolf.hasJoined = true;
            wolf.isActive = true;
            console.log(`На допомогу гобліну прибігає ${wolf.name} (${wolf.health} HP, атака ${wolf.attackPower})!`);
        }
    }

    if (!monster.isAlive() && !wolf.isAlive()) {
        break;
    }

    console.log();
    if (monster.isAlive()) {
        monster.attack(player);
    }

    if (wolf.isActive && wolf.isAlive() && player.isAlive()) {
        console.log();
        wolf.attack(player);
    }

    player.reduceCooldown();
    round++;
}

console.log();
if (player.isAlive() && !monster.isAlive() && !wolf.isAlive()) {
    console.log("Перемога!");
    console.log(`${player.name} переміг монстра та його союзника!`);
} else {
    console.log("Поразка!");
    console.log("Вороги перемогли гравця!");
}
