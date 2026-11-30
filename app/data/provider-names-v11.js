//
// Software provider names for the version 11 "Is this email address correct?"
// page (see registerV11Routes in routes.js).
//
// Credentials only record a client name, so the software provider is found
// from the start of the client name. The longest match wins, so
// Meridian_Waste_Group is Meridian Waste Group, not Meridian Software Ltd.
// All names are made up for the prototype.
//

const PROVIDERS = [
  ['Meridian_Waste_Group', 'Meridian Waste Group'],
  ['Meridian', 'Meridian Software Ltd'],
  ['Kerbside', 'Kerbside Technologies Ltd'],
  ['Skipflow', 'Skipflow Software Ltd'],
  ['Wastebase', 'Wastebase Systems Ltd'],
  ['Greenlane', 'Greenlane Digital Ltd'],
  ['Binwise', 'Binwise Solutions Ltd'],
  ['Circulr', 'Circulr Ltd'],
  ['Ecotrack', 'Ecotrack Data Ltd'],
  ['Haulage', 'Haulage Hub Ltd'],
  ['Recyclo', 'Recyclo Systems Ltd'],
  ['Tipsite', 'Tipsite Software Ltd'],
  ['Consignly', 'Consignly Ltd'],
  ['Thistle', 'Thistle Digital Ltd'],
  ['Dragonfly', 'Dragonfly Data Ltd'],
  ['Loadlog', 'Loadlog Ltd'],
  ['Compactor', 'Compactor Cloud Ltd'],
  ['Pennine', 'Pennine Data Services Ltd'],
  ['Severn', 'Severn Systems Ltd'],
  ['Clydeside', 'Clydeside Software Ltd'],
  ['Taff', 'Taff Digital Ltd'],
  ['Ashby', 'Ashby Waste Systems Ltd'],
  ['Metalnote', 'Metalnote Ltd'],
  ['Greenbin', 'Greenbin Data Ltd'],
  ['Ridgeway', 'Ridgeway Software Ltd'],
  ['Transferly', 'Transferly Ltd'],
  ['Carrick', 'Carrick Software Ltd'],
  ['Hazcon', 'Hazcon Digital Ltd']
].sort((a, b) => b[0].length - a[0].length)

// The software provider for a client name. A client name that matches no
// provider (for example one created in the session) is its own provider.
function providerFor (clientName) {
  const found = PROVIDERS.find(([match]) => clientName.toLowerCase().startsWith(match.toLowerCase()))
  return { name: found ? found[1] : clientName }
}

module.exports = { providerFor }
