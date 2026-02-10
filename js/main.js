import todoFormUtils, { getFormValues, hello } from './todoForm.js';
// import todoFormUtils from './todoForm.js';

todoFormUtils.hello();


const handleTodoEdit = () => {
  console.log('Edit ne');
};

const handleTodoDelete = (todo, todoElement) => {
  // Confirm user to delete
  const confirmMessage = `Are you sure to delete "${todo.title}"`;
  if (window.confirm(confirmMessage)) {
    console.log('Delete todo: ', todo, todoElement);
    // TODO: Remove todo from todo list

    // Remove element from UI
    todoElement.remove();
  }
};

const toggleTodoStatus = (todo, todoElement) => {
  todo.completed = !todo.completed;
  
  const statusIcon = todoElement.querySelector('.todo-status-icon');
  const statusText = todoElement.querySelector('.todo-status-text');
  
  if (todo.completed) {
    statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
    statusIcon.classList.add('completed');
    statusText.textContent = '已完成';
    statusText.classList.add('completed');
    todoElement.querySelector('.todo-item-title').style.textDecoration = 'line-through';
    todoElement.querySelector('.todo-item-title').style.color = '#6c757d';
  } else {
    statusIcon.innerHTML = '<i class="far fa-circle"></i>';
    statusIcon.classList.remove('completed');
    statusText.textContent = '未完成';
    statusText.classList.remove('completed');
    todoElement.querySelector('.todo-item-title').style.textDecoration = 'none';
    todoElement.querySelector('.todo-item-title').style.color = '';
  }
};

const toggleTodoDetails = (todoElement) => {
  const details = todoElement.querySelector('.todo-item-details');
  if (details.classList.contains('collapsed')) {
    details.classList.remove('collapsed');
    details.classList.add('expanded');
  } else {
    details.classList.remove('expanded');
    details.classList.add('collapsed');
  }
};

const getPriorityLabel = (priority) => {
  const labels = {
    high: '高',
    medium: '中',
    low: '低'
  };
  return labels[priority] || '中';
};

const getPriorityClass = (priority) => {
  const classes = {
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low'
  };
  return classes[priority] || 'priority-medium';
};

const buildTodoItem = (todo) => {
  // Find todo item template  
  const todoItemTemplate = document.querySelector('#todoItemTemplate');
  if (!todoItemTemplate) return null;

  // Clone template
  const todoItemFragment = todoItemTemplate.content.cloneNode(true);
  console.log(todoItemFragment);

  // Fill data: 
  // - Update li data-todo-id
  const todoElement = todoItemFragment.querySelector('li');
  if (todoElement) {
    todoElement.setAttribute('data-todo-id', todo.id.toString());
    
    // Add priority class to li for styling
    const priorityClass = getPriorityClass(todo.priority || 'medium');
    todoElement.classList.add(priorityClass);
  }

  // - Update todo title
  const todoTitleElement = todoElement.querySelector('#todoItemTitle');
  if (todoTitleElement) {
    todoTitleElement.innerText = todo.title;
    todoTitleElement.removeAttribute('id');
  }

  // - Update priority badge
  const priorityBadge = todoElement.querySelector('.todo-priority-badge');
  if (priorityBadge) {
    priorityBadge.textContent = getPriorityLabel(todo.priority || 'medium');
    priorityBadge.classList.add(getPriorityClass(todo.priority || 'medium'));
  }

  // - Update note text
  const noteText = todoElement.querySelector('.todo-note-text');
  if (noteText) {
    noteText.textContent = todo.note || '暂无备注';
  }

  // Initialize status
  if (todo.completed) {
    const statusIcon = todoElement.querySelector('.todo-status-icon');
    const statusText = todoElement.querySelector('.todo-status-text');
    statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
    statusIcon.classList.add('completed');
    statusText.textContent = '已完成';
    statusText.classList.add('completed');
    todoTitleElement.style.textDecoration = 'line-through';
    todoTitleElement.style.color = '#6c757d';
  }

  console.log(todoElement);

  // Add events
  const todoEditElement = todoElement.querySelector('#todoItemEdit');
  if (todoEditElement) {
    todoEditElement.addEventListener('click', (e) => {
      e.stopPropagation();
      handleTodoEdit();
    });
    todoEditElement.removeAttribute('id');
  }

  const todoDeleteElement = todoElement.querySelector('#todoItemRemove');
  if (todoDeleteElement) {
    todoDeleteElement.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        handleTodoDelete(todo, todoElement);
      }
    );
    todoDeleteElement.removeAttribute('id');
  }

  // Toggle status when clicking status icon
  const statusIcon = todoElement.querySelector('.todo-status-icon');
  if (statusIcon) {
    statusIcon.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTodoStatus(todo, todoElement);
    });
  }

  // Toggle details when clicking header
  const todoHeader = todoElement.querySelector('.todo-item-header');
  if (todoHeader) {
    todoHeader.addEventListener('click', () => {
      toggleTodoDetails(todoElement);
    });
  }

  // Return element
  return todoElement;
}



const renderTodoList = (todoList) => {
  // Validate
  // - Must be an array
  // - Find out ul element
  if (!Array.isArray(todoList)) return;

  const todoListElement = document.querySelector('#todoList');
  if (!todoListElement) return;

  for (const todo of todoList) {
    // Build todo item element
    const todoItemElement = buildTodoItem(todo);

    // Add to ul element
    todoListElement.appendChild(todoItemElement);
  }
};





// ----------------
// MAIN LOGIC
// ----------------
const todoList = [
  {
    id: 1,
    title: 'Learn JS NEW',
    priority: 'high',
    note: '学习JavaScript基础知识',
    completed: false,
  },
  {
    id: 2,
    title: 'Code JS NEW',
    priority: 'medium',
    note: '练习编写JavaScript代码',
    completed: true,
  }
];
renderTodoList(todoList);

// ---------------------------
// ADD TODO 

// const getFormValues = () => {
//   const todoForm = document.querySelector('#todoForm');
//   if (!todoForm) return {};

//   const formValues = {};
//   const controlNameList = ['title'];
//   for (const controlName of controlNameList) {
//     const controlSelector = `[name=${controlName}]`;
//     const control = todoForm.querySelector(controlSelector);
//     const controlValue = control ? control.value : control;

//     formValues[controlName] = controlValue;
//   }

//   return formValues;
// };

const handleTodoFormSubmit = (e, todoForm) => {
  console.log('Form submit: ', getFormValues());
  e.preventDefault();

  const formValues = getFormValues();
  
  // 验证：如果todo没有输入内容，不能添加到list中，并且弹出提示信息
  if (!formValues.title || formValues.title.trim() === '') {
    alert('不能输入内容为空！请输入待办事项内容。');
    return;
  }
  
  const newTodo = {
    id: Date.now(), // 使用时间戳作为唯一ID
    title: formValues.title.trim(),
    priority: formValues.priority || 'medium',
    note: formValues.note || '',
    completed: false,
  };

  // Add to todoList
  todoList.push(newTodo);

  // Add new li element
  const todoListElement = document.querySelector('#todoList');
  if (todoListElement) {
    const todoElement = buildTodoItem(newTodo);

    if (todoElement) {
      todoListElement.appendChild(todoElement);
    }
  }

  todoForm.reset();
};

const todoForm = document.querySelector('#todoForm');
if (todoForm) {
  // todoForm.addEventListener('submit', e => handleTodoFormSubmit(e));
  todoForm.addEventListener('submit', e => handleTodoFormSubmit(e, todoForm));
}
