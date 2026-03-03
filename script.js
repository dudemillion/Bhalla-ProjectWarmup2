function describeRoom(room) {
    if (room == "entrance") {
        console.log("The entrance to the house, old and broken down.")
    } else if (room == "hallway") {
        console.log("The entrance hallway to the house, 2 hallways leading out from it.")
    } else if (room == "righthallway") {
        console.log("Right from the entrance hallway, this hallway has 2 rooms and stairs down to the basement.")
    } else if (room == "basement") {
        console.log("The basement, containing only one chair.")
    } else if (room == "darkness") {
        console.log("Only darkness.")
    } else {
        console.log("Error! Room does not exist.")
    }
}
describeRoom("darkness");

const exampleNode = {
    image: "images/placeholder.jpg",
    text: "This is an example node for my story!",
    choices: ["Okay!", "I don't like this exampleNode."]
}
console.log(exampleNode.choices);

const entrance = {
    title: "The Entrance",
    image: "images/entrance.jpg",
    text: "The entrance to the house. You feel a cold breeze brush against your legs, causing a shiver to run up your spine. Something is telling you this isn't a good idea.",
    choices: ["Enter", "Leave"]
};
const hallway = {
    title: "The Hallway",
    image: "images/hallway.jpg",
    text: "Despite the unnerving feeling you get even just touching the door to the house, you enter. You see a hallway, with 2 hallways. You look at the left one, and it's blocked off by piles and piles of... chairs? The only way to go is right, but the staggering amount of chairs in the left hallway causes you to rethink continuing forward.",
    choices: ["Go into the right hallway", "Leave"]
};
const righthallway = {
    title: "The Right Hallway",
    image: "images/righthallway.jpg",
    text: "As you enter the right hallway, you hear a loud slam behind you. You anxiously peer back into the hallway you came from, only to find the door is sealed shut. Welp, no backing out now. You notice a stairwell, likely down into the basement. The two rooms ahead of you, as you look into them, also have quite the supply of chairs, filling the room. You can't help but feel this place is more than its letting on.",
    choices: ["Go down the stairs"]
};
const basement = {
    title: "The Basement",
    image: "images/basement.jpg",
    text: "You enter the basement, stairs creaking with each step you take further into the darkened abyss. As you reach the bottom of the stairs, you notice only one thing; A singular chair in the middle of the room. Contrasting from the other rooms that were filled to the brim with chairs, the basement weirdly contains only one. You feel unnerved in the presence of this chair, as if you're not supposed to be here. Although, your legs ARE feeling a bit tired...",
    choices: ["Sit down"]
};
const end = {
    title: "...",
    image: "images/darkness.webp",
    text: "You sit down on the chair. ... ... ... Nothing. You can't see anything. You can't feel anything. You can't smell anything. You can't taste anything. You can't hear anything. You aren't anything to anyone. Not anymore. Once a person, now forgotten, as you have become one... with the chairs.",
    choices: []
};
let storyNodes = [entrance, hallway, righthallway, basement, end];
let storyimage = document.getElementById("storyimage");
let storycaption = document.getElementById("storycaption");
let storytitle = document.getElementById("storytitle");
function displayNode(i) {
    if (storyNodes[i].choices.length === 0) {
        let theend = document.createElement("p");
        theend.innerHTML = "There is no way forward.";
        document.body.appendChild(theend);
    }
    storytitle.innerHTML = storyNodes[i].title;
    storyimage.src = storyNodes[i].image;
    storycaption.innerHTML = storyNodes[i].text;
}
displayNode(4);

function logAllNodes() {
    for (const node of storyNodes) {
        console.log(node.text);
    }
} 
logAllNodes();