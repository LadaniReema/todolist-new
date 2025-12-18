// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo} = props
  const {id, title} = todoDetails

  const onClickButton = () => {
    deleteTodo(id)
  }
  return (
    <li className="list-container">
      <p className="para">{title}</p>
      <button type="button" className="button" onClick={onClickButton}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
