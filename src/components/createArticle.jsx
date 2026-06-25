function CreateArticle({ onSubmit }) {
  console.log("CreateArticle render");
  return (
    <>
      <h2>Create Article</h2>
      <form
        action=""
        onSubmit={e => {
          e.preventDefault();
          onSubmit(e.target.title.value, e.target.desc.value, Number(e.target.lv.value));
        }}
      >
        <div>
          <label htmlFor="title">title</label>
          <input type="text" name="title" id="title" />
        </div>
        <div>
          <label htmlFor="desc">desc</label>
          <textarea name="desc" id="desc"></textarea>
        </div>
        <div>
          <label htmlFor="lv">난이도</label>
          <input type="number" name="lv" id="lv" min="1" max="5" defaultValue={1} />
        </div>
        <button>Submit</button>
      </form>
    </>
  );
}
export default CreateArticle;
