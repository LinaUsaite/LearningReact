function getImageUrl(person, size = 's') {
  return (
    'https://i.imgur.com/' +
    person.imageId +
    size +
    '.jpg'
  );
}


function Avatar({person, size}) {
    return(
        <img 
        className="avatar rounded-full"
        src={getImageUrl(person)}
        alt={person.name}
        width={size}
        height={size}
        />
    );
}


export default function Profile1() {
    return (
        <div className="w-md h-auto flex gap-4">
            <div>
        <Avatar
        size={100}
        person={{
            name: "Katsuko Saruhashi",
            imageId: "YfeOqp2"
        }}
        />
        </div>
        <div>
        <Avatar
        size={80}
        person={{
            name: "Aklilu Lemma",
            imageId: "OKS67lh"
        }}

        />
        </div>
        <div>
        <Avatar
        size={50}
        person={{
            name: "Lin Lanying",
            imageId: "1bX5QH6"
        }}
        />
        </div>
        </div>
    );
}