export const getAllMemes = async () => {
  const respose = await fetch("https://api.imgflip.com/get_memes");

  return await respose.json();
};
