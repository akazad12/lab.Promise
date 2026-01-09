// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.js";

//Central is a directory, tells us what db to sue based on id
//dbs - give general user infor based on id
//vault - gives us sensiteve use info based on id
async function getUserData(id) {
  //centralize teh similar dbs under one variable
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };

  try {
    //Central to get what db
    const currentDB = await central(id);

    //Go to particular DB to get basic data
    let basicData = await dbs[currentDB](id);

    //Go to vault to get sensitive data
    let vaultData = await vault(id);
    let valueData = await vault(id);
    console.log({ id, ...basicData, ...vaultData });
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}
console.log(getUserData(8));
