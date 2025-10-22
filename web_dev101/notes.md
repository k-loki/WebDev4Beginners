# CSS Lo gurthupettukovalisinavi

### Overflow

div lo nundi edyina ele overflow aytihe....

1. overflow: hidden;
2. overflow: auto;  (default)
3. overflow: scroll;
4. overflow: visible;
5. overflow: inherit;
6. overflow: initial;
7. overflow: unset;

E options lo best auto..

### Margin

- property auto lo peditheyy, aa element yeppudu pg madyalo undataniki try chestadi
- margin-left pedithey appudu right ki undataniki try chestadi
- vice-versa for margin right

### Float

- float property kuda bavundi
  images pakkanunde next para start avtundi...
  float: left; pedithey left ki float avtundi

### Display

- Specifies how/if an ele is displayed...
- one of the main properties
- Konni -->

1. Block level

- Starts on a new line
- takes up full width available (if no specific widht is mentioned)
  ex :- h1, div, p, form, header, footer etc...

2. Inline

- Does not start on a new line
- takes up only necessary width (eventhough specific widht is mentioned!!)
  ex:- span, a, img etc...

3. Inline-block

- Behaves like inline ele but can have margin and padding
- Takes up only necessary width
- Can have height and width
- ex:- button, input etc...
  that is without specific width and height, inline-block will behave as inline

4. None

- The ele is not displayed at all
- The ele will be removed from the normal flow of the page
- ex:- display: none;

5. Flex (not flex box just called as flex-box)

- The ele becomes a flex container and the ele's children becomes flex items
- display: flex
- flex direction ani pedithey aa division lo unna elements ki apply avuthayii....

height and width % lo set pettukuntey responsive ga untundi!
but px los set chesthey static ga untadi

### Position

- realtive = positioned relative to where it normally
- fixed = positioned relative to the viewport
- absolute = positioned relative to the nearest positioned ancestor
- sticky = based on user's scroll position
- static = default
