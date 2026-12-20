import { trainCollection, type Train } from "./train.model.ts";

const loadAllTrains = async(): Promise<Train[]> =>{
    const query = trainCollection.find();
    return query.toArray();
}

export default {
    loadAllTrains
}

