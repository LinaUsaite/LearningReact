export default function MyButton(){
    function handleClick() {
        alert("You clicked me!");
    }
    return (
        <button onClick={handleClick} className="shadow-2xl p-3 w-36 ml-20 mt-10 rounded-2xl bg-emerald-200 text-fuchsia-800 border-s-olive-50">
            Click me!
        </button>
    );
}