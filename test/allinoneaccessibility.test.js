const htmlParser = require('node-html-parser');

beforeEach(() => {
    global.__registerMock = jest.fn();
    hexo = {
        config: {
            allinoneaccessibility: {
                allinoneaccessibility: {
                    enable: false
                }
            }
        }
    };
});


test('When allinoneaccessibility is disabled', () => {
    const res = require('../lib/allinoneaccessibility')(hexo)();
    expect(res).toBe('');
});

test('When measurement_id is not defined while allinoneaccessibility is enabled', () => {
    hexo.config.allinoneaccessibility.allinoneaccessibility = {
        enable: true
    };
    expect(require('../lib/allinoneaccessibility')(hexo)).toThrow();
});

test('When measurement_id is defined while allinoneaccessibility is enabled', () => {
    hexo.config.allinoneaccessibility.allinoneaccessibility = {
        enable: true,
    };

    const res = require('../lib/allinoneaccessibility')(hexo)();
    const scriptElement = htmlParser.parse(res);
    expect(scriptElement.innerText).toContain("measurementidabc");
});
