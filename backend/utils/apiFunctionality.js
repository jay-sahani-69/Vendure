class APIFunctionality{
    constructor(query, queryStr){ // Here query is the mongoDB query and the queryStr is the query object.
        this.query = query;
        this.queryStr = queryStr;
    }
    
    search() {
        const keyword = this.queryStr.keyword ? {
            name: {
                $regex: this.queryStr.keyword,
                $options: "i"
            }
        } : {}
        this.query = this.query.find({...keyword});
        return this;
    }

    filter(){
        const queryCopy = {...this.queryStr};
        ["keyword", "page", "limit"].forEach( key => delete queryCopy[key]);
        this.query = this.query.find(queryCopy);
        return this;
    }

    pagination(resultsPerPage){
        const currentPage = Number(this.queryStr.page) || 1;
        const skip = resultsPerPage*(currentPage-1);
        this.query = this.query.limit(resultsPerPage).skip(skip);
        return this;
    }
}

export default APIFunctionality;