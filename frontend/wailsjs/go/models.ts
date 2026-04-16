export namespace main {
	
	export class Wine {
	    ID: string;
	    name: string;
	    type: string;
	    year: number;
	    ranking: number;
	    available: boolean;
	    quantity: number;
	
	    static createFrom(source: any = {}) {
	        return new Wine(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.year = source["year"];
	        this.ranking = source["ranking"];
	        this.available = source["available"];
	        this.quantity = source["quantity"];
	    }
	}

}

