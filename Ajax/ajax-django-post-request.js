
function formatForm() {
    const title = createPostForm.querySelector("input[name=title]").value;
    const body = createPostForm.querySelector("textarea[name=body]").value;
    const images = createPostForm.querySelector("input[name=image]").files;
    const newObj = { title: title, body: body, images: [] };

    for (const key in images) {
        if (typeof images[key] === "object") {
            newObj.images = [...newObj.images, images[key]];
        }
    }

    const formData = new FormData();

    for (let key in newObj) {
        if (key == "images") {
            newObj[key].forEach((obj) => {
                formData.append("image", obj);
            });
        } else {
            formData.append(key, newObj[key]);
        }
    }

    postData(formData)
}



async function postData(formData) {

    const url = ''
    const body = formData

    const resp = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', // if new formData(), do not nedd this line, browser adds multipart/form-data
            'X-CSRFToken': getCSRFToken('csrftoken'),
            'X-Requested-With': 'XMLHttpRequest'  // Important header to indicate it's an AJAX request
        },
        body: JSON.stringify(body) // if body is formData(), do not need stringify()
    })

    const data = await resp.json()
}


function getCSRFToken(params) {
    const cookie = document.cookie
        .split(";")
        .find((obj) => obj.trim().startsWith(params));

    const csrftoken = cookie.split("=").splice(-1).join("");
    return csrftoken || null;
}
