# Analysis Responses

## Candidate Information

| Field | Value |
|-------|-------|
| **Name** |Breymer Robes |
| **Date** |15/12/2025 |

---

## Question 1: Performance Bottlenecks

> What are the two main performance bottlenecks in your implementation? How would you address them?

### Bottleneck 1
 
**What:** implementing react.js I have no experience and 48 hrs it's not enough  

**Why it's a problem:** short time and building real-time and deploy ready app

**Solution:** learnig reading and udemy course

### Bottleneck 2

**What:** tailwindcss  

**Why it's a problem:** no experince with it

**Solution:** application works after that trying to apply css

---

## Question 2: Real-time Updates

> The client asks: "Can we add real-time updates so clients see new comments without refreshing?"

**Recommended approach:** base on technology stack used in this project WebSocket it's the better approach  

**How it works:**  client server acrh: client sent http request to the server requesting data with special headers
once stablished, the connection remains open, creating continuous commnucation channel in both-way
**Why this approach:** node and react support Websocket

**Trade-offs:**  
**(Pros)** 
real time push
simplify communication
fewer resouce used
full duplex communication

**(Cons)**
Debugging DIfficulty
Infrastructure complexity
State Management Burden

