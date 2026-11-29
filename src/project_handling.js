import {Todo} from './todo.js';

export class Project{
    constructor(title, description){
        this.title = title;
        this.description = description;
        this.todos = {};
    }

    addExistingTodo(todo){
        this.todos[todo.id] = todo;
    }
    addNewTodo(title, description, dueDate, priority, completed = false){
        const todo = new Todo(title, description, dueDate, priority, completed);
        this.addExistingTodo(todo);
    }
    removeTodo(todoID){
        delete this.todos[todoID];
    }
    getTodos(){
        return Object.values(this.todos);
    }
    editTodos(id, editedProperty){
        const todo = this.todos[id];
        if(editedProperty == null) throw new Error("Nothing was passed to edit");
        if(!todo) return false;
        for(let j = 0; j < Object.keys(editedProperty).length; j++){
            if(Object.keys(editedProperty)[j] == 'id'){
                return false;
            }
        }
        for(let i = 0; i < Object.keys(editedProperty).length; i++){
            if(((Object.keys(editedProperty)[i] == 'title' || Object.keys(editedProperty)[i] == 'description' || Object.keys(editedProperty)[i] == 'dueDate' || Object.keys(editedProperty)[i] == 'priority') && (Object.values(editedProperty)[i] != false &&
                Object.values(editedProperty)[i] != null &&
                Object.values(editedProperty)[i] != undefined))  || (Object.keys(editedProperty)[i] == 'completed' && ((Object.values(editedProperty)[i]) === true || (Object.values(editedProperty)[i]) === false))){
                continue;
            }else{
                return false;
            }
        }
        for(let i = 0; i < Object.keys(editedProperty).length; i++){
            
            this.todos[id][Object.keys(editedProperty)[i]] = Object.values(editedProperty)[i];
            
        }
        
        return true;
    }
}
export class ProjectStorage{
    #storageArr
    constructor(){
        this.#storageArr = [];
    }
    addProject(project){
        for(let i = 0; i < this.#storageArr.length; i++){
            if(this.#storageArr[i] == project){
                return false;
            }else{
                continue;
            }

        }
        this.#storageArr.push(project);
        return true;
    }
    deleteProject(project){
        for(let i = 0; i < this.#storageArr.length; i++){
            if(this.#storageArr[i] == project){
                this.#storageArr.splice(i, 1);
                return true;
            }else{
                continue;
            }

        }
        return false;
    }
    getStorage(){
        const tempStorage = [];
        for(let i = 0; i < this.#storageArr.length; i++){
            tempStorage.push(this.#storageArr[i]);
        }
        return tempStorage;
    }
}