from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    path=[[0, 2, 1], [3, 0, 2, 1], [2, 0, 3, 1, 0]]
    def play(a):
        b=q('[data-a="%s"]'%a)
        expect(b).to_be_enabled()
        if narrow:b.tap()
        else:p.keyboard.press(str(a+1))
    expect(q('svg')).to_be_visible()
    expect(q('#undo')).to_be_disabled()
    snap('step1')
    play(path[0][0])
    q('#undo').click()
    expect(q('#undo')).to_be_disabled()
    play(path[0][0])
    q('#reset').click()
    expect(q('#undo')).to_be_disabled()
    for level,moves in enumerate(path):
        for i,a in enumerate(moves):
            play(a)
            if level==1 and i==len(moves)//2-1:snap('step2')
        expect(q('#advance')).to_be_visible()
        if level==2:snap('step3')
        q('#advance').click()
    expect(q('#level')).to_have_text('01 / 03')
    expect(q('#undo')).to_be_disabled()
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
