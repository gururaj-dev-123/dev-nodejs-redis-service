# dev-nodejs-redis-service
This is sample code of nodejs service is integrated with redis cache db.

1. What is Redis?
Redis is an open source, in-memory data structure store, used as a database, 
cache and message broker. It supports data structures such as strings, hashes,
 lists, sets, sorted sets with range queries, bitmaps and geospatial 
 indexes with radius queries.


2. What is in-memory Database?
The in-memory database is a database where it keeps the dataset in RAM. 
Means that for every interaction with database, you will only access the Main memory;
 No DISK operations involved during this interaction. Hence the operation will be faster as
  it directly aceess main memoery instead of any disk operation.


3. Redis Data Types :  
String
Hash
List
Set
Sorted set
Vector set
Stream
Bitmap
Bitfield
Geospatial
JSON
Probabilistic data types
Time series


4. Data type explaination :
Strings :-
Redis strings are the most basic Redis data type, representing a sequence of bytes.
Maximum string size: 512MB
examples - 
SET employee:1 Guru
GET employee:1 
SET employee:1 Guru NX (which will fail because already employee:1 is exist,NX is used to SET value only if the key is not exist)
MSET bike:1 "Deimos" bike:2 "Ares" bike:3 "Vanth" (MSET is used for setting multiple values in a single go)
MGET bike:1 bike:2 bike:3 (MGET is used for getting multiple values using multiple keys)

We can set counters using Redis string for increment or decriment 

> SET total_crashes 0
OK
> INCR total_crashes
(integer) 1
> INCRBY total_crashes 10
(integer) 11

> SET total_crashes 5
OK
> DECR total_crashes
(integer) 4
> DECRBY total_crashes 3
(integer) 1


 ----------------------------------------------------------

 JSON :-
 The JSON capability of Redis Open Source provides JavaScript Object Notation (JSON)
 support for Redis. It lets you store, update, and retrieve JSON values in a Redis database.

 A JSON value passed to a command can have a depth of up to 128. 
 If you pass to a command a JSON value that contains an object or an array with a nesting 
 level of more than 128, the command returns an error.

 ------------------------------------------------------------

 List :-
 Redis lists are linked lists of string values. Redis lists are frequently used to:
   Implement stacks and queues.
   Build queue management for background worker systems.

LPUSH adds a new element to the head of a list; RPUSH adds to the tail.
LPOP removes and returns an element from the head of a list; RPOP does the same but from the tails of a list.
LLEN returns the length of a list.
LMOVE atomically moves elements from one list to another.
LRANGE extracts a range of elements from a list.
LTRIM reduces a list to the specified range of elements.

Examples: 
> LPUSH bikes:repairs bike:1
(integer) 1
> LPUSH bikes:repairs bike:2
(integer) 2
> RPOP bikes:repairs
"bike:1"
> RPOP bikes:repairs
"bike:2"

> LPUSH bikes:repairs bike:1
(integer) 1
> LPUSH bikes:repairs bike:2
(integer) 2
> LMOVE bikes:repairs bikes:finished LEFT LEFT
"bike:2"
> LRANGE bikes:repairs 0 -1
1) "bike:1"
> LRANGE bikes:finished 0 -1
1) "bike:2"

> DEL bikes:repairs
(integer) 1
> RPUSH bikes:repairs bike:1 bike:2 bike:3 bike:4 bike:5
(integer) 5
> LTRIM bikes:repairs 0 2
OK
> LRANGE bikes:repairs 0 -1
1) "bike:1"
2) "bike:2"
3) "bike:3"

---------------------------------------------------------

SET :-
A Redis set is an unordered collection of unique strings (members). You can use Redis sets to efficiently:

Track unique items (e.g., track all unique IP addresses accessing a given blog post).
Represent relations (e.g., the set of all users with a given role).
Perform common set operations such as intersection, unions, and differences.
Basic commands 

SADD adds a new member to a set.
SREM removes the specified member from the set.
SISMEMBER tests a string for set membership.
SINTER returns the set of members that two or more sets have in common (i.e., the intersection).
SCARD returns the size (a.k.a. cardinality) of a set.

Example -

> SADD bikes:racing:france bike:1
(integer) 1
> SADD bikes:racing:france bike:1
(integer) 0
> SADD bikes:racing:france bike:2 bike:3
(integer) 2
> SADD bikes:racing:usa bike:1 bike:4
(integer) 2

--------------------------------------------------------

Hash :-
Redis hashes are record types structured as collections of field-value pairs. 
You can use hashes to represent basic objects and to store groupings of counters, among other things.

> HSET bike:1 model Deimos brand Ergonom type 'Enduro bikes' price 4972
(integer) 4
> HGET bike:1 model
"Deimos"
> HGET bike:1 price
"4972"
> HGETALL bike:1
1) "model"
2) "Deimos"
3) "brand"
4) "Ergonom"
5) "type"
6) "Enduro bikes"
7) "price"
8) "4972"

-----------------------------------------------------------

There are some other datatypes which is available in redis where it can be used rarely

Ref : https://redis.io/docs/latest/develop/data-types/

-----------------------------------------------------------
