'use strict';
// Each entry in lines is one visit. An array gives the punchline its own beat.
const neighbors=[
 {id:'dottie',name:'Dottie',place:'157th by New Park',x:1100,y:543,lines:[
  ["Can I get a picture of you and Chumley? A little to the left, Brendan.", "A little more. Little more. Perfect.", "Now it's just Chumley."],
  "I yelled 'Cheese!' to get his attention. Sal came running out of New Park with a grater.",
  ()=>told('bestdog')?"The bow tie! Oh, we're losing the light. Somebody hold up a slice. I need him looking this way.":"I made you a wallet print. I made Chumley one too. Does he have a wallet?"
 ]},
 {id:'skip',name:'Skip',place:'Sugar Bun',x:562,y:437,lines:[
  ["I can do a kickflip. All I need is six feet of smooth sidewalk.", "I've been looking since third grade."],
  "My board made it all the way to Lindenwood on its own. I got there nine minutes later.",
  ()=>told('carmine')?"That man saving the parking spot? He tried to parallel park my skateboard. Took him four tries.":"There's a crack on 92nd shaped exactly like Ohio. Ohio and I have a history."
 ]},
 {id:'bea',name:'Bea',place:'Queens Library',x:540,y:216,lines:[
  ["I just finished a library book on how to throw your voice.", "(From inside the book return) IT'S OVERDUE."],
  "The big one on the bottom is a pop-up book of Queens. You have to open it outside.",
  ()=>P.read?"I tried Rewind on a mystery novel. Now I know who did it and I can't remember why I'm mad at him.":"I put a bookmark in the dictionary under 'bookmark.' I like to think it's home now."
 ]},
 {id:'carmine',name:'Carmine',place:'Lindenwood',x:306,y:446,lines:[
  ["I'm holding this parking spot for my brother. He called to say he's getting off the Belt.", "The Mets were up by two. I remember that much."],
  ["Update on my brother. He's on the service road.", "Update on the Mets. I'd rather not."],
  "He drove right past me. He saw a better spot. We're communicating through our mother now."
 ]},
 {id:'inez',name:'Inez',place:'Old Howard Beach',x:1456,y:776,lines:[
  ["I can name every plane coming into JFK just by the sound. That was a 747. That was an A320.", "That was my upstairs neighbor moving a chair."],
  "I wave at every plane. Yesterday a woman in 14A waved back. We're getting pretty serious.",
  ["May I have your attention, please?", "Oh. I was practicing my airport voice. I've never gotten this far."]
 ]},
 {id:'ziggy',name:'Ziggy',place:'Coleman Square',x:1683,y:718,lines:[
  ["I got a standing ovation on the A train once.", "It was rush hour. Still counts."],
  ()=>P.done?"The door chime's back! I can finally play the second half of my song.":"I've been filling in for the missing door chime. You try playing three notes at every stop and see if you don't start improvising.",
  "That's my guitar solo you're hearing. My amp's broken, so the guy on the platform is doing it with his mouth."
 ]},
 {id:'pearl',name:'Pearl',place:'Shellbank Basin',x:1286,y:944,lines:[
  ["I folded my electric bill into a boat. When she reaches Jamaica Bay, I consider it paid.", "Go on, sweetheart. Catch the tide."],
  ["She's back.", "Somebody put a little late fee on her."],
  "The new one's made out of a takeout menu. In rough seas, prices are subject to change."
 ]},
 {id:'june',name:'June',place:'Cross Bay Florist',x:969,y:1110,lines:[
  ["This bouquet's an apology. I asked the guy what he did.", "He said, 'How tall can you make it?'"],
  "One of my sunflowers keeps turning to face Cross Bay. I think it's waiting for the Q53.",
  ()=>told('bestdog')?"I did the flowers for that wedding. That dog caught the bouquet, put it down and went back to sleep.":"I sell forget-me-nots. There's a guy who comes in for them every week. I don't have the heart to tell him."
 ]},
 {id:'manny',name:'Manny',place:'Stop & Shop',x:565,y:1119,lines:[
  ()=>won('king')?["Store's open. I went in for a gallon of milk. It came out to meet me."]:["I just saw a hot dog chase the mailman. I know what you're thinking.","No, the bun was keeping up just fine."],
  ["Dryer three takes one sock from every load. Today it gave one back.", "It was the one I lost in 1996. It was still warm."],
  ["I left a note in dryer three. 'Do you have this sock in blue?'", "I just got a note back. 'What shade?'"],
  ["Navy. I told it navy.", "Brendan, that's a sailor in there."]
 ]},
 {id:'nell',name:'Nell',place:'Spring Creek',x:172,y:1582,lines:[
  ["You're wondering why I have my umbrella up on a sunny day.", "Look at his little face. You want me to fold him?"],
  "When it rains, I get the dry side. He gets the side he likes.",
  ()=>told('spring')?"Leo asked if I'd seen a pigeon in a hat. I said yes. He put me down as a witness.":"One time a real frog called out to him. I squeaked the handle. They talked for an hour."
 ]},
 {id:'vince',name:'Vince',place:'Hamilton Beach',x:2016,y:1457,lines:[
  ["I'm making a documentary about the footbridge. The first cut was six hours long.", "I got it down to five by taking out the scene where I explain what a bridge is."],
  ["Chumley, baby! How'd you like a walk-on role?", "A lie-down role? Sure. We can do that."],
  ()=>told('dottie')?"Dottie sent over the publicity stills. Sorry, Brendan. Looks like you got cut again.":"The festival called my movie a real sleeper. They sent a photo of the audience."
 ]},
 {id:'tino',name:'Tino',place:'Charles Park',x:1376,y:1918,lines:[
  ["Try my new flavor, Jamaica Bay.", "It's vanilla. I just stand here when I sell it."],
  "The Belt Parkway sundae takes forty-five minutes to go three scoops.",
  "Every time I ring my little bell, a seagull drops a nickel in my hand. He's getting close."
 ]}
];

// The original sidewalk conversations also have follow-ups.
const sidewalkTalk={
 block:["This morning the parking meter asked for my credit score. I decided to walk.",
  "I walked all the way home. There was a ticket on my front door.",
  "I appealed. They want a picture of the spot where I didn't park."],
 coleman:["I came here for the AirTrain. I have now seen a train in the air. I feel there's been a misunderstanding.",
  "I travel light. This suitcase is empty. I just walk faster when I'm pulling it.",
  ()=>told('ziggy')?"That guy with the guitar asked where I was going. I told him. Now he's writing a song about Terminal 4.":"My boarding pass says I'm in group B. They just called everyone with a blue pen. I'm starting to panic."],
 spring:["I'm doing a census of the pigeons in Spring Creek. Every time I get to twenty, one of them changes hats.",
  "Please keep your voice down. The pigeon with the little hat is doing a census of me.",
  ()=>told('nell')?"Nell's frog umbrella is my best witness. He's got a clear view in both directions.":"Preliminary results are in. There are twenty pigeons and forty-one hats."],
 bridge:["One side of this footbridge is old Howard Beach. The other side is Hamilton Beach. In the middle, you get a nice breeze.",
  ()=>told('vince')?"Vince made me walk across this bridge seventeen times. In the credits I'm 'Man Considering Bridge.'":"Some kid's making a movie about the bridge. I'm playing a guy who crosses it. I've been preparing my whole life.",
  "The bridge creaks in two different keys. Walk back and forth fast enough and you've got a polka."],
 dock:["I saw something gold on the other side of Shellbank Basin. Go up to 157th if you want to get around the water.",
  ()=>told('pearl')?"A tiny boat came by with an electric bill on it. I gave it a little push. It's got places to be.":"Sometimes my echo gets here before I say anything. Saves me a lot of time.",
  "Chumley and I are watching the tide come in. He said to let him know when it gets here."]
};
function nextChat(n,lines){
 // Keep visits separate from quest flags so existing saves and rewards still work.
 const visits=P.chats??={};
 const i=visits[n.id]||0,line=lines[i];
 visits[n.id]=(i+1)%lines.length;
 return typeof line==='function'?line():line
}
