class Todo{
    constructor(title, description, dueDate, priority, completed = false){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = completed;
        this.id = crypto.randomUUID();
    }
    toggleCompleted(){
        this.completed = (this.completed) ? false : true;
    }
}

export{Todo}