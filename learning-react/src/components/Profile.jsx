import TodoList from "./TodoList";
const user = {
  name: "Hedy Lamar",
  imageUrl: "https://i.imgur.com/yXOvdOSs.jpg",
};

const { name, imageUrl } = user;

export default function Profile() {
  return (
    <>
      <div className="w-90 h-90 rounded-3xl shadow-2xl m-20">
        <h1 className=" font-medium m-10 pt-5">{name}</h1>
        <img
          className="avatar w-30 h-30 m-10 rounded-full"
          src={imageUrl}
          alt={"Photo of " + { name }}
        />
        <TodoList />
      </div>
    </>
  );
}
