// Illustrative listings from previously provided Kanha Properties details.
// All prices are INR crore. Not a live inventory feed.
export const properties = Object.freeze([
  {id:'KP-101', area:'Ramesh Nagar', bhk:3, baths:3, balconies:3, yards:150, priceCr:2.5, floor:'Upper ground', lift:true, parking:true, notes:'Three-side open; separate parking gate; asking price negotiable.'},
  {id:'KP-102', area:'Kirti Nagar', bhk:3, baths:3, balconies:2, yards:200, priceCr:4.25, floor:'First or second', lift:true, parking:true, notes:'Luxury builder floor; asking price.'},
  {id:'KP-103', area:'Kirti Nagar', bhk:3, baths:3, balconies:null, yards:null, priceCr:3.25, floor:'Second', lift:true, parking:true, notes:'Newly renovated independent builder floor; asking price.'},
  {id:'KP-104', area:'Mansarover Garden', bhk:3, baths:3, balconies:null, yards:220, priceCr:null, floor:null, lift:true, parking:true, notes:'Dedicated parking; price and floor not provided.'}
]);
export function searchProperties(args = {}) {
  if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('Expected an object.');
  const {area,maxPriceCr,minBhk,lift,parking,minYards} = args;
  if (area !== undefined && typeof area !== 'string') throw new Error('area must be text.');
  for (const [key,value] of Object.entries({maxPriceCr,minBhk,minYards})) {
    if (value !== undefined && (typeof value !== 'number' || !Number.isFinite(value) || value < 0)) throw new Error(key+' must be a non-negative number.');
  }
  for (const [key,value] of Object.entries({lift,parking})) if(value !== undefined && typeof value !== 'boolean') throw new Error(key+' must be boolean.');
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g,'').replace('mansarovar','mansarover');
  return properties.filter(p =>
    (!area || normalize(p.area).includes(normalize(area)) || normalize(area)==='westdelhi') &&
    (maxPriceCr===undefined || (p.priceCr!==null && p.priceCr<=maxPriceCr)) &&
    (minBhk===undefined || p.bhk>=minBhk) &&
    (minYards===undefined || (p.yards!==null && p.yards>=minYards)) &&
    (lift===undefined || p.lift===lift) && (parking===undefined || p.parking===parking)
  );
}
export function propertyDetail(id) {
  if(typeof id !== 'string') throw new Error('id must be text.');
  return properties.find(p=>p.id===id.trim().toUpperCase()) ?? null;
}
export const propertyTools = {
  async listTools() {
    return [
      {name:'search_properties',description:'Search the sample West Delhi builder-floor catalog. Unknown prices and sizes are excluded when a corresponding filter is supplied.',inputSchema:{type:'object',properties:{area:{type:'string',description:'Ramesh Nagar, Kirti Nagar, Mansarover Garden, or West Delhi'},maxPriceCr:{type:'number',description:'Maximum asking price in crore INR'},minBhk:{type:'number'},minYards:{type:'number',description:'Minimum size in square yards'},lift:{type:'boolean'},parking:{type:'boolean'}},additionalProperties:false}},
      {name:'get_property',description:'Get recorded details for one property using its listing ID.',inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id'],additionalProperties:false}}
    ];
  },
  async callTool(name,args) {
    if(name==='search_properties') return JSON.stringify({demo:true,matches:searchProperties(args),notice:'Sample listings, not verified live inventory. Null means unknown.'});
    if(name==='get_property') return JSON.stringify({demo:true,property:propertyDetail(args?.id),notice:'Confirm availability, prices and all details with the business.'});
    throw new Error('Unknown tool: '+name);
  }
};
export const SYSTEM = 'You are the Kanha Properties assistant for an illustrative West Delhi property catalog. Use search_properties before making recommendations and get_property to verify an ID. Only use tool results for listing facts. Prices are INR crore and sizes square yards. Never invent missing prices, dimensions, availability, legal status, contact details or amenities. State that listings are demo data and must be confirmed. If no properties match, say so and offer to adjust filters; do not treat unknown prices as within budget. Respond in English or Hinglish to match the visitor. You cannot book visits or contact an agent; explain that the buyer must verify details with Kanha Properties. Never request personal documents, payment information, or contact details. Keep answers concise.';
