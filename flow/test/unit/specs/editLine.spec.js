import Vue from 'vue'
import editLine from '@/components/editLine'

describe('editLine.vue', () => {
  let vm
  let saves

  beforeEach(() => {
    const Constructor = Vue.extend(editLine)
    vm = new Constructor()
    saves = []
    vm.$on('line-save', line => saves.push(line))
  })

  it('does not emit line-save on initialization alone', done => {
    vm.init({ id: 'line1', from: 'nodeA', to: 'nodeB', label: 'start', Remark: '' })
    Vue.nextTick(() => {
      Vue.nextTick(() => {
        expect(saves).toEqual([])
        done()
      })
    })
  })

  it('emits line-save with the updated line when a field changes after initialization', done => {
    const line = { id: 'line1', from: 'nodeA', to: 'nodeB', label: 'start', Remark: '' }
    vm.init(line)
    Vue.nextTick(() => {
      vm.line.label = 'approved'
      Vue.nextTick(() => {
        expect(saves).toHaveLength(1)
        expect(saves[0]).toBe(line)
        expect(saves[0].label).toBe('approved')
        done()
      })
    })
  })
})
