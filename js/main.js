import todoFormUtils, { getFormValues, hello } from './todoForm.js';
// import todoFormUtils from './todoForm.js';

todoFormUtils.hello();


const handleTodoEdit = (todo, todoElement) => {
  const newTitle = prompt('编辑待办事项:', todo.title);
  if (newTitle !== null && newTitle.trim() !== '') {
    todo.title = newTitle.trim();
    const titleElement = todoElement.querySelector('.todo-item-title');
    if (titleElement) {
      titleElement.innerText = todo.title;
    }
  }
};

const handleTodoDelete = (todo, todoElement) => {
  // Confirm user to delete
  const confirmMessage = `确定要删除 "${todo.title}" 吗？`;
  if (window.confirm(confirmMessage)) {
    console.log('Delete todo: ', todo, todoElement);
    
    // Remove todo from todoList array
    const index = todoList.findIndex(t => t.id === todo.id);
    if (index > -1) {
      todoList.splice(index, 1);
    }

    // Remove element from UI
    todoElement.remove();
  }
};

const toggleTodoStatus = (todo, todoElement) => {
  todo.completed = !todo.completed;
  
  const statusIcon = todoElement.querySelector('.todo-status-icon');
  const statusText = todoElement.querySelector('.todo-status-text');
  const titleElement = todoElement.querySelector('.todo-item-title');
  
  if (todo.completed) {
    statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
    statusIcon.classList.add('completed');
    statusText.textContent = '已完成';
    statusText.classList.add('completed');
    if (titleElement) {
      titleElement.style.textDecoration = 'line-through';
      titleElement.style.color = '#6c757d';
    }
  } else {
    statusIcon.innerHTML = '<i class="far fa-circle"></i>';
    statusIcon.classList.remove('completed');
    statusText.textContent = '未完成';
    statusText.classList.remove('completed');
    if (titleElement) {
      titleElement.style.textDecoration = 'none';
      titleElement.style.color = '';
    }
  }
};

const toggleTodoDetails = (todoElement) => {
  const details = todoElement.querySelector('.todo-item-details');
  if (details) {
    if (details.classList.contains('collapsed')) {
      details.classList.remove('collapsed');
      details.classList.add('expanded');
    } else {
      details.classList.remove('expanded');
      details.classList.add('collapsed');
    }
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
  
  // Get the li element from the fragment
  const todoElement = todoItemFragment.querySelector('li');
  if (!todoElement) return null;

  // Fill data: 
  // - Update li data-todo-id
  todoElement.setAttribute('data-todo-id', todo.id.toString());
  
  // Add priority class to li for styling
  const priorityClass = getPriorityClass(todo.priority || 'medium');
  todoElement.classList.add(priorityClass);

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
    if (statusIcon) {
      statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
      statusIcon.classList.add('completed');
    }
    if (statusText) {
      statusText.textContent = '已完成';
      statusText.classList.add('completed');
    }
    if (todoTitleElement) {
      todoTitleElement.style.textDecoration = 'line-through';
      todoTitleElement.style.color = '#6c757d';
    }
  }

  // Add events - 必须在fragment被添加到DOM之前绑定事件
  const todoEditElement = todoElement.querySelector('#todoItemEdit');
  if (todoEditElement) {
    todoEditElement.addEventListener('click', (e) => {
      e.stopPropagation();
      handleTodoEdit(todo, todoElement);
    });
    todoEditElement.removeAttribute('id');
  }

  const todoDeleteElement = todoElement.querySelector('#todoItemRemove');
  if (todoDeleteElement) {
    todoDeleteElement.addEventListener('click', (e) => {
      e.stopPropagation();
      handleTodoDelete(todo, todoElement);
    });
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
    if (todoItemElement) {
      todoListElement.appendChild(todoItemElement);
    }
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

const handleTodoFormSubmit = (e, todoForm) => {
  console.log('Form submit: ', getFormValues());
  e.preventDefault();

  const formValues = getFormValues();
  
  // 验证：如果todo没有输入内容，不能添加到list中，并且弹出提示信息
  if (!formValues.title || formValues.title.trim() === '') {
    alert('不能输入为空！请输入待办事项内容。');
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
      
      // 确保列表可见 - 滚动到新添加的元素
      todoElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  todoForm.reset();
};

const todoForm = document.querySelector('#todoForm');
if (todoForm) {
  todoForm.addEventListener('submit', e => handleTodoFormSubmit(e, todoForm));
}
