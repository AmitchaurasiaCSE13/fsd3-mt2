import Item from '../models/Item.js'
export async function stats(req,res) {
  const [total,lost,found,open,returned] = await Promise.all(
    [{},{reportType:'Lost'},{reportType:'Found'},{status:'Open'},{status:'Returned'}]
      .map(filter=>Item.countDocuments(filter)))
  res.json({total,lost,found,open,returned})
}
