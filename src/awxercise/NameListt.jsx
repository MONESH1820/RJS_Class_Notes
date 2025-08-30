function NameList() {
  const names = ['Alice', 'Bob', 'Charlie' ,'Monesh'];

  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
}
export default NameList;