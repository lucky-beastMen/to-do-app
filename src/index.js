import "./style.css";

import { Todo } from "./todo.js";
import {Project} from "./project_handling.js";

document.querySelector("#content").textContent = "Hello world";
const storage = new ProjectStorage();
const defaultProject = new Project("Default", "");
storage.addProject(defaultProject);

