module.exports = async function () {
  const id = this.resourcePath.match(/(\d+)\.outer$/)[1]
  const { value } = await this.importModule(`./${id}.js`)
  return `export default ${JSON.stringify(value)}`
}
