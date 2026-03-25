function initUI() {

  // 중복 방지
  const app = document.getElementById("app")!
  if (document.querySelector(".l-root")) return

  // template 가져오기
  const tpl = document.getElementById("tpl-layout") as HTMLTemplateElement
  const node = tpl.content.firstElementChild!.cloneNode(true) as HTMLElement

  // body 초기화 후 mount
  app.replaceChildren(node)

  // 스타일 1회 생성
  mountStyle()
}

export function mountLayoutBtn() {

  const btn = document.createElement("button")
  btn.textContent = "LAYOUT"

  btn.style.position = "fixed"
  btn.style.top = "20px"
  btn.style.left = "50%"
  btn.style.transform = "translateX(-50%)"
  btn.style.zIndex = "9999"

  btn.onclick = () => {
    current = (current + 1) % layouts.length
    applyLayout()
  }

  document.body.appendChild(btn)
}

mountLayoutBtn()

function mountStyle() {

  if (document.getElementById("ui-style")) return

  const style = document.createElement("style")
  document.head.appendChild(style)
}


function getSlot(name: "header" | "aside" | "main" | "footer") {
  return document.querySelector(`[data-slot="${name}"]`) as HTMLElement
}

function setHeader(el: HTMLElement) {
  const slot = getSlot("header")
  slot.replaceChildren(el)
}

function appendMain(el: HTMLElement) {
  const slot = getSlot("main")
  slot.appendChild(el)
}

initUI()
mountLayoutBtn()

const h = document.createElement("div")
h.textContent = "HEADER"
setHeader(h)

const btv = document.createElement("button")
btv.textContent = "버트"
appendMain(btv)

btv.onclick = () => {
  const card = document.createElement("div")
  card.textContent = "카드"
  appendMain(card)
}


const layouts = ["default", "center"] as const
let current = 0

function applyLayout() {
  const root = document.querySelector(".l-root") as HTMLElement

  root.classList.remove("layout-default", "layout-center")
  root.classList.add(`layout-${layouts[current]}`)

  console.log("현재 레이아웃:", layouts[current])
}
