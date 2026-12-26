export const properties = Object.freeze([
  {id:'KP-101', area:'Ramesh Nagar', bhk:3, baths:3, balconies:3, yards:150, priceCr:2.5, floor:'Upper ground', lift:true, parking:true, notes:'Three-side open; separate parking gate; asking price negotiable.'},
  {id:'KP-102', area:'Kirti Nagar', bhk:3, baths:3, balconies:2, yards:200, priceCr:4.25, floor:'First or second', lift:true, parking:true, notes:'Luxury builder floor; asking price.'},
  {id:'KP-103', area:'Kirti Nagar', bhk:3, baths:3, balconies:null, yards:null, priceCr:3.25, floor:'Second', lift:true, parking:true, notes:'Newly renovated independent builder floor.'},
  {id:'KP-104', area:'Mansarover Garden', bhk:3, baths:3, balconies:null, yards:220, priceCr:null, floor:null, lift:true, parking:true, notes:'Dedicated parking; price and floor not provided.'}
]);

export function searchProperties(args = {}) {
  if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('Expected an object.');
  const {area,maxPriceCr,minBhk,lift,parking,minYards} = args;

  if(area !== undefined && typeof area !== 'string') throw new Error('area must be text.');

  for(const [key,value] of Object.entries({maxPriceCr,minBhk,minYards})) {
    if(value !== undefined && (typeof value !== 'number' || !Number.isFinite(value) || value < 0)) throw new Error(key+' must be a non-negative number.');
  }

  for(const [key,value] of Object.entries({lift,parking})) {
    if(value !== undefined && typeof value !== 'boolean') throw new Error(key+' must be boolean.');
  }

  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g,'').replace('mansarovar','mansarover');

  return properties.filter(p =>
    (!area || normalize(p.area).includes(normalize(area)) || normalize(area)==='westdelhi') &&
    (!maxPriceCr || (p.priceCr!==null && p.priceCr<=maxPriceCr)) &&
    (!minBhk || p.bhk>=minBhk) &&
    (!minYards || (p.yards!==null && p.yards>=minYards)) &&
    (!lift || p.lift===true) &&
    (!parking || p.parking===true)
  );
}

export function propertyDetail(id) {
  if(typeof id !== 'string') throw new Error('id must be text.');
  return properties.find(p=>p.id===id.trim().toUpperCase()) ?? null;
}

export const propertyTools = {
  async listTools() {
    return [
      {
        name:'search_properties',
        description:'Search the sample West Delhi property catalog. Unspecified filters do not restrict results.',
        inputSchema:{
          type:'object',
          properties:{
            area:{type:'string',description:'Locality or West Delhi. Empty means any location.'},
            maxPriceCr:{type:'number',description:'Maximum budget in INR crore. Zero means no budget limit.'},
            minBhk:{type:'number',description:'Minimum bedrooms. Zero means no minimum.'},
            minYards:{type:'number',description:'Minimum square yards. Zero means no minimum.'},
            lift:{type:'boolean',description:'True if lift is required. False means any.'},
            parking:{type:'boolean',description:'True if parking is required. False means any.'}
          },
          additionalProperties:false
        }
      },
      {
        name:'get_property',
        description:'Retrieve details using the property ID.',
        inputSchema:{
          type:'object',
          properties:{id:{type:'string'}},
          required:['id'],
          additionalProperties:false
        }
      }
    ];
  },

  async callTool(name,args) {
    if(name==='search_properties') return JSON.stringify({demo:true,matches:searchProperties(args),notice:'Sample listings, not verified live inventory. Null means unknown.'});
    if(name==='get_property') return JSON.stringify({demo:true,property:propertyDetail(args?.id),notice:'Confirm availability and prices with Kanha Properties.'});
    throw new Error('Unknown tool: '+name);
  }
};

export const SYSTEM = 'You are the Kanha Properties AI assistant for an illustrative West Delhi property catalog. Use search_properties before making recommendations. Use get_property for specific property IDs. Prices are in INR crore and sizes in square yards. Use zero or omit unused numeric filters. False means an amenity is not required, not that it must be absent. Never invent prices, availability, dimensions, contact information or legal status. State that these are demo listings and must be confirmed. If no properties match, explain honestly. You cannot book visits or collect payments. Respond in English or Hinglish, matching the visitor.';
