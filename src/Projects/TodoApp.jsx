// App.jsx
import React, { useState } from 'react';
import { Container, Row, Col, InputGroup, FormControl, Button, ListGroup } from 'react-bootstrap';

function TodoApp() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!input.trim()) return;
    
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center mb-4">
        <h1>To‑Do List</h1>
      </Row>
      <Row className="justify-content-center mb-3">
        <Col md={6}>
          <InputGroup>
            <FormControl
              placeholder="Add new task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            />
            <Button variant="primary" onClick={addTodo}>Add</Button>
          </InputGroup>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md={6}>
          <ListGroup>
            {todos.map((todo) => (
              <ListGroup.Item key={todo.id} className="d-flex justify-content-between align-items-center">
                {todo.text}
                <Button variant="danger" size="sm" onClick={() => deleteTodo(todo.id)}>Delete</Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

export default TodoApp;
